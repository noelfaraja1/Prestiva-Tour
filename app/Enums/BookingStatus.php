<?php

namespace App\Enums;

enum BookingStatus: string
{
    case Requested = 'requested';
    case PartnerReview = 'partner_review';
    case ConfirmedByPartner = 'confirmed_by_partner';
    case AwaitingPayment = 'awaiting_payment';
    case Paid = 'paid';
    case Confirmed = 'confirmed';
    case InProgress = 'in_progress';
    case Completed = 'completed';
    case Rejected = 'rejected';
    case Expired = 'expired';
    case Cancelled = 'cancelled';
    case Refunded = 'refunded';

    /** @return array<int, self> */
    public function allowedNext(): array
    {
        return match ($this) {
            self::Requested => [self::PartnerReview, self::Cancelled, self::Rejected],
            self::PartnerReview => [self::ConfirmedByPartner, self::Rejected, self::Cancelled, self::Expired],
            self::ConfirmedByPartner => [self::AwaitingPayment, self::Cancelled],
            self::AwaitingPayment => [self::Paid, self::Expired, self::Cancelled],
            self::Paid => [self::Confirmed, self::Refunded],
            self::Confirmed => [self::InProgress, self::Refunded],
            self::InProgress => [self::Completed, self::Refunded],
            self::Completed => [self::Refunded],
            self::Rejected, self::Expired, self::Cancelled, self::Refunded => [],
        };
    }

    public function canMoveTo(self $to): bool
    {
        return in_array($to, $this->allowedNext(), true);
    }

    public function isClosed(): bool
    {
        return in_array($this, [self::Rejected, self::Expired, self::Cancelled, self::Refunded], true);
    }
}
