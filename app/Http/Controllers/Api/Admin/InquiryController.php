<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InquiryController extends Controller
{
    public function index(Request $request)
    {
        $query = Inquiry::query()->latest('id');
        foreach (['type', 'status'] as $filter) {
            if ($value = $request->query($filter)) {
                $query->where($filter, $value);
            }
        }

        return response()->json($query->paginate(25)->withQueryString());
    }

    public function update(Request $request, Inquiry $inquiry): JsonResponse
    {
        $data = $request->validate(['status' => 'required|in:new,in_progress,closed']);
        $inquiry->update($data);

        return response()->json(['data' => $inquiry->refresh()]);
    }
}
