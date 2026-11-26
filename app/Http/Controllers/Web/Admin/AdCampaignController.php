<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdCampaign;
use App\Models\Event;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/** Adverts and sponsorships: what runs in the app, what it costs, and how it performs. */
class AdCampaignController extends Controller
{
    public function index(): View
    {
        return view('admin.ads.index', ['campaigns' => AdCampaign::with('event')->latest('id')->paginate(20)]);
    }

    public function create(): View
    {
        return $this->form(new AdCampaign([
            'kind' => 'ad',
            'status' => 'active',
            'payment_status' => 'unpaid',
            'action_label' => 'Learn more',
        ]));
    }

    public function store(Request $request): RedirectResponse
    {
        AdCampaign::create($this->validated($request));

        return redirect()->route('admin.ads.index')->with('status', 'Campaign saved.');
    }

    public function edit(AdCampaign $campaign): View
    {
        return $this->form($campaign);
    }

    public function update(Request $request, AdCampaign $campaign): RedirectResponse
    {
        $campaign->update($this->validated($request));

        return redirect()->route('admin.ads.index')->with('status', 'Campaign saved.');
    }

    public function destroy(AdCampaign $campaign): RedirectResponse
    {
        $campaign->delete();

        return redirect()->route('admin.ads.index')->with('status', 'Campaign deleted.');
    }

    private function form(AdCampaign $campaign): View
    {
        return view('admin.ads.form', [
            'campaign' => $campaign,
            'placements' => AdCampaign::PLACEMENTS,
            'events' => Event::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'kind' => 'required|in:ad,sponsorship',
            'advertiser' => 'required|string|max:120',
            'placement' => ['required', Rule::in(array_keys(AdCampaign::PLACEMENTS))],
            'event_id' => 'nullable|integer|exists:events,id',
            'headline' => 'required|string|max:120',
            'body' => 'required|string|max:240',
            'action_label' => 'required|string|max:40',
            'url' => 'required|url:https|max:255',
            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',
            'status' => 'required|in:active,paused',
            'price_minor' => 'required|integer|min:0',
            'payment_status' => 'required|in:unpaid,paid',
        ]);
    }
}
