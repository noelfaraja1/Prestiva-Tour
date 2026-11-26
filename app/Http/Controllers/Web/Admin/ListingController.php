<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Package;
use App\Models\Tour;
use App\Support\Catalogue;
use App\Support\Image;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * Admin screens to change a listing's details, status and, above all, its PICTURE SOURCE.
 * Paste a link (or a path inside /public) into "Image source" and save: the site updates at once.
 */
class ListingController extends Controller
{
    public function index(Request $request, string $segment): View
    {
        $model = Catalogue::forRoute($segment);

        return view('admin.listings.index', [
            'segment' => $segment,
            'items' => $model::query()->orderBy('name')->paginate(25),
        ]);
    }

    public function edit(string $segment, int $id): View
    {
        $item = Catalogue::forRoute($segment)::findOrFail($id);

        return view('admin.listings.edit', [
            'segment' => $segment,
            'item' => $item,
            'scenes' => Image::SCENES,
            'statuses' => ['draft', 'pending_review', 'published', 'ongoing', 'completed', 'suspended', 'cancelled'],
        ]);
    }

    public function update(Request $request, string $segment, int $id): RedirectResponse
    {
        $item = Catalogue::forRoute($segment)::findOrFail($id);

        $rules = [
            'name' => 'required|string|max:190',
            'description' => 'nullable|string|max:4000',
            'city' => 'nullable|string|max:80',
            'status' => 'required|string|max:20',
            'image_url' => 'nullable|string|max:600',
            'image_alt' => 'nullable|string|max:190',
            'scene' => ['nullable', Rule::in(Image::SCENES)],
            'is_featured' => 'sometimes|boolean',
        ];

        // Extra fields that only events have.
        if ($item instanceof Event) {
            $rules += [
                'venue' => 'nullable|string|max:160',
                'starts_at' => 'nullable|date',
                'ends_at' => 'nullable|date|after_or_equal:starts_at',
                'verification_status' => 'required|in:unverified,verified',
                'verification_note' => 'nullable|string|max:400',
                'highlights' => 'nullable|string|max:2000',
                'gallery' => 'nullable|string|max:3000',
            ];
        }

        $data = $request->validate($rules);

        // Only events, tours and packages have a "featured" switch.
        if ($this->canBeFeatured($item)) {
            $data['is_featured'] = $request->boolean('is_featured');
        } else {
            unset($data['is_featured']);
        }

        if ($item instanceof Event) {
            // One item per line in the form becomes a list.
            $data['highlights'] = $this->lines($data['highlights'] ?? '');
            $data['gallery'] = $this->lines($data['gallery'] ?? '');
        }

        $item->update($data);

        return redirect()->route('admin.listings.edit', [$segment, $item->id])->with('status', 'Saved.');
    }

    private function canBeFeatured(object $item): bool
    {
        return $item instanceof Event || $item instanceof Tour || $item instanceof Package;
    }

    /** "one per line" text box => array without blank lines. */
    private function lines(string $text): array
    {
        return array_values(array_filter(array_map('trim', preg_split('/\R/', $text))));
    }
}
