<?php

namespace Tests\Concerns;

use App\Models\Booking;
use App\Models\Property;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

trait BuildsBookings
{
    protected function demoUser(string $email): User
    {
        return User::where('email', $email)->firstOrFail();
    }

    protected function actAs(string $email): User
    {
        $user = $this->demoUser($email);
        Sanctum::actingAs($user);

        return $user;
    }

    /** A one-night stay booking that the hotel partner has already accepted. Returns the booking. */
    protected function bookingAwaitingPayment(): Booking
    {
        $stay = Property::where('slug', 'bahari-court-hotel')->firstOrFail();

        $this->actAs('customer@prestiva.test');
        $id = $this->postJson('/api/bookings', ['kind' => 'property', 'id' => $stay->id, 'quantity' => 1, 'guests' => 2])
            ->assertCreated()
            ->json('data.id');

        $this->actAs('hotel@prestiva.test');
        $this->postJson("/api/partner/bookings/{$id}/respond", ['decision' => 'accept'])->assertOk();

        $this->actAs('customer@prestiva.test');

        return Booking::findOrFail($id);
    }
}
