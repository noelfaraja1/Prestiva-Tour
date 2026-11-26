<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Api\GroupRequestController as PublicGroupRequestController;
use App\Http\Controllers\Controller;
use App\Models\GroupRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class GroupRequestController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = GroupRequest::query()->with('quotations')->latest('id');
        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        return response()->json([
            'data' => $query->get()->map(fn ($g) => PublicGroupRequestController::present($g))->values(),
        ]);
    }

    /** Build a quotation from partner rates. A newer quotation supersedes any open one. */
    public function quote(Request $request, GroupRequest $groupRequest): JsonResponse
    {
        $data = $request->validate([
            'lines' => 'required|array|min:1|max:30',
            'lines.*.description' => 'required|string|max:190',
            'lines.*.amount_minor' => 'required|integer|min:0',
            'valid_until' => 'nullable|date|after:today',
            'notes' => 'nullable|string|max:2000',
        ]);

        DB::transaction(function () use ($groupRequest, $data) {
            $groupRequest->quotations()->where('status', 'sent')->update(['status' => 'superseded']);
            $groupRequest->quotations()->create([
                'lines' => $data['lines'],
                'total_minor' => collect($data['lines'])->sum('amount_minor'),
                'currency' => $groupRequest->currency,
                'valid_until' => $data['valid_until'] ?? null,
                'notes' => $data['notes'] ?? null,
                'status' => 'sent',
            ]);
            $groupRequest->update(['status' => 'quoted']);
        });

        return response()->json(['data' => PublicGroupRequestController::present($groupRequest->refresh())], 201);
    }
}
