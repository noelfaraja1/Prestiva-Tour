<?php

namespace App\Http\Resources;

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Services\PaymentCurrencies;
use App\Support\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $b = $this->resource;
        $isAdmin = (bool) $request->user()?->hasRole('admin');

        return [
            'id' => $b->id,
            'reference' => $b->reference,
            'status' => $b->status->value,
            'payment_status' => $b->payment_status->value,
            'total' => Money::toArray($b->total_minor, $b->currency),
            'guests' => $b->guests,
            'travel_start' => $b->travel_start?->toDateString(),
            'travel_end' => $b->travel_end?->toDateString(),
            'notes' => $b->notes,
            'source' => $b->source,
            'payment_deadline' => $b->payment_deadline?->toIso8601String(),
            'payment_options' => $b->status === BookingStatus::AwaitingPayment
                ? app(PaymentCurrencies::class)->options($b)
                : [],
            'amount_paid' => $this->whenLoaded('payments', function () use ($b) {
                $paid = $b->payments->where('status', PaymentStatus::Paid)->sortByDesc('id')->first();

                return $paid ? Money::toArray($paid->amount_minor, $paid->currency) : null;
            }),
            'event' => $this->whenLoaded('event', fn () => $b->event ? [
                'id' => $b->event->id, 'name' => $b->event->name, 'slug' => $b->event->slug,
            ] : null),
            'items' => $this->whenLoaded('items', fn () => $b->items->map(fn ($i) => [
                'id' => $i->id,
                'name' => $i->name,
                'kind' => $i->bookable_type,
                'quantity' => $i->quantity,
                'unit_price' => Money::toArray($i->unit_price_minor, $b->currency),
                'line_total' => Money::toArray($i->line_total_minor, $b->currency),
                'partner_status' => $i->partner_status,
            ])->values()),
            'history' => $this->whenLoaded('history', fn () => $b->history->map(fn ($h) => [
                'from' => $h->from_status,
                'to' => $h->to_status,
                'by' => $h->actor_role,
                'reason' => $h->reason,
                'at' => $h->created_at?->toIso8601String(),
            ])->values()),
            'customer' => $this->whenLoaded('user', fn () => $isAdmin && $b->user ? [
                'id' => $b->user->id, 'name' => $b->user->name, 'email' => $b->user->email, 'phone' => $b->user->phone,
            ] : null),
            'created_at' => $b->created_at?->toIso8601String(),
        ];
    }
}
