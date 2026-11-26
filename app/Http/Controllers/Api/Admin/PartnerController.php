<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PartnerController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Partner::query()->with('user')->latest('id');
        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        return response()->json(['data' => $query->get()->map(fn ($p) => $this->present($p))->values()]);
    }

    public function approve(Partner $partner): JsonResponse
    {
        return $this->setStatus($partner, 'approved');
    }

    public function reject(Partner $partner): JsonResponse
    {
        return $this->setStatus($partner, 'rejected');
    }

    public function suspend(Partner $partner): JsonResponse
    {
        return $this->setStatus($partner, 'suspended');
    }

    public function commission(Request $request, Partner $partner): JsonResponse
    {
        $data = $request->validate(['commission_bps' => 'required|integer|min:0|max:5000']);
        $partner->update($data);

        return response()->json(['data' => $this->present($partner->refresh())]);
    }

    private function setStatus(Partner $partner, string $status): JsonResponse
    {
        $partner->update(['status' => $status]);

        return response()->json(['data' => $this->present($partner->refresh())]);
    }

    private function present(Partner $p): array
    {
        return [
            'id' => $p->id,
            'business_name' => $p->business_name,
            'type' => $p->type,
            'status' => $p->status,
            'commission_percent' => $p->commission_bps / 100,
            'email' => $p->email,
            'phone' => $p->phone,
            'owner' => $p->user ? ['id' => $p->user->id, 'name' => $p->user->name, 'email' => $p->user->email] : null,
        ];
    }
}
