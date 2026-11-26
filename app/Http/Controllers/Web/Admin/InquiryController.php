<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\GroupRequest;
use App\Models\Inquiry;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/** Inbox for contact, investor, partner and sponsor enquiries, plus group travel requests. */
class InquiryController extends Controller
{
    public function index(): View
    {
        return view('admin.inbox', [
            'inquiries' => Inquiry::latest()->paginate(20),
            'groupRequests' => GroupRequest::latest()->limit(10)->get(),
        ]);
    }

    public function update(Request $request, Inquiry $inquiry): RedirectResponse
    {
        $data = $request->validate(['status' => 'required|in:new,in_progress,closed']);
        $inquiry->update($data);

        return back()->with('status', 'Updated.');
    }
}
