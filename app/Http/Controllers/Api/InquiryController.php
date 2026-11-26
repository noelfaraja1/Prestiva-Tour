<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Contact, partner, investor, sponsor, advertiser and corporate enquiries. Lead capture only. */
class InquiryController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'type' => 'required|in:contact,partner,investor,sponsor,advertiser,corporate',
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:190',
            'phone' => 'nullable|string|max:30',
            'organization' => 'nullable|string|max:160',
            'message' => 'required|string|max:4000',
            'payload' => 'nullable|array|max:20',
        ]);

        $inquiry = Inquiry::create($data + ['status' => 'new']);

        return response()->json([
            'message' => 'Thanks. We received your enquiry and will reply by email.',
            'reference' => $inquiry->id,
        ], 201);
    }
}
