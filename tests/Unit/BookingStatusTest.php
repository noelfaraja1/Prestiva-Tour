<?php

namespace Tests\Unit;

use App\Enums\BookingStatus;
use PHPUnit\Framework\TestCase;

class BookingStatusTest extends TestCase
{
    public function test_the_happy_path_is_allowed_step_by_step(): void
    {
        $path = [
            BookingStatus::Requested,
            BookingStatus::PartnerReview,
            BookingStatus::ConfirmedByPartner,
            BookingStatus::AwaitingPayment,
            BookingStatus::Paid,
            BookingStatus::Confirmed,
            BookingStatus::InProgress,
            BookingStatus::Completed,
        ];

        for ($i = 0; $i < count($path) - 1; $i++) {
            $this->assertTrue($path[$i]->canMoveTo($path[$i + 1]), "{$path[$i]->value} should move to {$path[$i + 1]->value}");
        }
    }

    public function test_steps_cannot_be_skipped(): void
    {
        $this->assertFalse(BookingStatus::Requested->canMoveTo(BookingStatus::Paid));
        $this->assertFalse(BookingStatus::PartnerReview->canMoveTo(BookingStatus::AwaitingPayment));
        $this->assertFalse(BookingStatus::AwaitingPayment->canMoveTo(BookingStatus::Confirmed));
    }

    public function test_closed_bookings_stay_closed(): void
    {
        foreach ([BookingStatus::Rejected, BookingStatus::Expired, BookingStatus::Cancelled, BookingStatus::Refunded] as $status) {
            $this->assertTrue($status->isClosed());
            $this->assertSame([], $status->allowedNext());
        }
    }

    public function test_paid_bookings_leave_only_through_confirmation_or_refund(): void
    {
        $this->assertFalse(BookingStatus::Paid->canMoveTo(BookingStatus::Cancelled));
        $this->assertTrue(BookingStatus::Paid->canMoveTo(BookingStatus::Refunded));
    }
}
