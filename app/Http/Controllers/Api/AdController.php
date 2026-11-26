<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AdCampaign;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Live adverts for the app. What advertisers pay is never included here. */
class AdController extends Controller
{
    public function index(): JsonResponse
    {
        $campaigns = AdCampaign::query()->live()->latest('id')->get()->map(fn (AdCampaign $c) => [
            'id' => $c->id,
            'kind' => $c->kind,
            'advertiser' => $c->advertiser,
            'placement' => $c->placement,
            'event_id' => $c->event_id,
            'headline' => $c->headline,
            'body' => $c->body,
            'action_label' => $c->action_label,
            'url' => $c->url,
        ]);

        return response()->json(['data' => $campaigns]);
    }

    /** Counts one view or tap of a live campaign. */
    public function track(Request $request, int $campaign): JsonResponse
    {
        $data = $request->validate(['event' => 'required|in:impression,click']);

        AdCampaign::query()->live()->findOrFail($campaign)
            ->increment($data['event'] === 'click' ? 'clicks' : 'impressions');

        return response()->json(['status' => 'ok']);
    }
}
