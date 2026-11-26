<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Package;
use App\Models\PackageItem;
use App\Support\Catalogue;
use App\Support\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/** Package builder. Admins see supplier cost and margin; the public API never does. */
class PackageController extends Controller
{
    public function index(): JsonResponse
    {
        $packages = Package::with('items.itemable')->latest('id')->get();

        return response()->json(['data' => $packages->map(fn ($p) => $this->present($p))->values()]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate($this->rules());
        $package = DB::transaction(function () use ($data) {
            $package = Package::create($this->attributes($data) + [
                'slug' => Str::slug($data['name']).'-'.Str::lower(Str::random(5)),
                'currency' => config('prestiva.currency'),
            ]);
            $this->syncItems($package, $data['items'] ?? []);

            return $package;
        });

        return response()->json(['data' => $this->present($package->load('items.itemable'))], 201);
    }

    public function update(Request $request, Package $package): JsonResponse
    {
        $data = $request->validate($this->rules());
        DB::transaction(function () use ($package, $data) {
            $package->update($this->attributes($data));
            if (array_key_exists('items', $data)) {
                $this->syncItems($package, $data['items'] ?? []);
            }
        });

        return response()->json(['data' => $this->present($package->refresh()->load('items.itemable'))]);
    }

    public function destroy(Package $package): JsonResponse
    {
        $package->delete();

        return response()->json(['message' => 'Package removed.']);
    }

    private function rules(): array
    {
        return [
            'name' => 'required|string|max:190',
            'type' => 'required|in:event,safari_stay,beach,weekend,corporate,vip',
            'city' => 'nullable|string|max:80',
            'description' => 'nullable|string|max:5000',
            'price_minor' => 'nullable|integer|min:0',
            'price_unit' => 'nullable|string|max:40',
            'supplier_cost_minor' => 'nullable|integer|min:0',
            'capacity' => 'nullable|integer|min:1',
            'booking_deadline' => 'nullable|date',
            'status' => 'nullable|in:draft,published',
            'items' => 'nullable|array|max:30',
            'items.*.kind' => 'required|in:property,vehicle,tour',
            'items.*.id' => 'required|integer',
            'items.*.quantity' => 'nullable|integer|min:1|max:99',
        ];
    }

    private function attributes(array $data): array
    {
        return [
            'name' => $data['name'],
            'type' => $data['type'],
            'city' => $data['city'] ?? null,
            'description' => $data['description'] ?? null,
            'price_minor' => $data['price_minor'] ?? null,
            'price_unit' => $data['price_unit'] ?? 'per person',
            'supplier_cost_minor' => $data['supplier_cost_minor'] ?? null,
            'capacity' => $data['capacity'] ?? null,
            'booking_deadline' => $data['booking_deadline'] ?? null,
            'status' => $data['status'] ?? 'draft',
        ];
    }

    private function syncItems(Package $package, array $items): void
    {
        $package->items()->delete();

        foreach ($items as $item) {
            $class = Catalogue::forKind($item['kind']);
            if (! $class::query()->whereKey($item['id'])->exists()) {
                throw ValidationException::withMessages(['items' => ['One of the package items does not exist.']]);
            }
            PackageItem::create([
                'package_id' => $package->id,
                'itemable_type' => (new $class)->getMorphClass(),
                'itemable_id' => $item['id'],
                'quantity' => $item['quantity'] ?? 1,
            ]);
        }
    }

    private function present(Package $p): array
    {
        $price = $p->price_minor;
        $cost = $p->supplier_cost_minor;

        return [
            'id' => $p->id,
            'slug' => $p->slug,
            'name' => $p->name,
            'type' => $p->type,
            'status' => $p->status,
            'city' => $p->city,
            'capacity' => $p->capacity,
            'booking_deadline' => $p->booking_deadline?->toDateString(),
            'price' => Money::toArray($price, $p->currency, $p->price_unit),
            'supplier_cost' => Money::toArray($cost, $p->currency),
            'margin' => ($price !== null && $cost !== null) ? Money::toArray($price - $cost, $p->currency) : null,
            'margin_percent' => ($price && $cost !== null) ? round(($price - $cost) / $price * 100, 1) : null,
            'items' => $p->items->map(fn ($i) => [
                'kind' => $i->itemable_type,
                'id' => $i->itemable_id,
                'name' => $i->itemable?->name,
                'quantity' => $i->quantity,
            ])->values(),
        ];
    }
}
