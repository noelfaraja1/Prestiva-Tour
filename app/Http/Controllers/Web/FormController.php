<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\GroupRequest;
use App\Models\Inquiry;
use App\Support\Seo;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/** Public forms: contact, investor, partner, sponsor enquiries and group travel requests. */
class FormController extends Controller
{
    public function contact(Request $request): View
    {
        return view('pages.contact', [
            'type' => $request->query('type', 'contact'),
            'seo' => Seo::page('Contact us', 'Talk to Prestiva about travel, partnerships, sponsorship or investment.'),
        ]);
    }

    public function storeInquiry(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'type' => 'required|in:contact,partner,investor,sponsor,advertiser,corporate',
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:190',
            'phone' => 'nullable|string|max:30',
            'organization' => 'nullable|string|max:160',
            'message' => 'required|string|max:4000',
        ]);

        Inquiry::create($data + ['status' => 'new']);

        return back()->with('status', 'Thanks. We received your message and will reply by email.');
    }

    public function groupRequest(Request $request): View
    {
        return view('pages.group-request', [
            'events' => Event::visible()->orderBy('name')->get(['id', 'name']),
            'selected' => $request->query('event'),
            'seo' => Seo::page('Group travel request', 'Planning travel for a team, company or fan club? Send your dates and we prepare a quotation.'),
        ]);
    }

    public function storeGroupRequest(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'contact_name' => 'required|string|max:120',
            'contact_email' => 'required|email|max:190',
            'contact_phone' => 'nullable|string|max:30',
            'organization' => 'nullable|string|max:160',
            'event_id' => 'nullable|exists:events,id',
            'party_size' => 'required|integer|min:1|max:5000',
            'arrival_date' => 'required|date',
            'departure_date' => 'required|date|after_or_equal:arrival_date',
            'notes' => 'nullable|string|max:4000',
        ]);

        GroupRequest::create($data + ['user_id' => $request->user()?->id, 'status' => 'submitted']);

        return redirect()->route('group-request')->with('status', 'Request received. We will send a quotation by email.');
    }
}
