<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use App\Services\WebTripService;
use App\Support\Seo;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

/** Sign in, create an account and sign out (session based). */
class AuthPageController extends Controller
{
    public function __construct(private WebTripService $trips) {}

    public function showLogin(): View
    {
        return view('auth.login', ['seo' => Seo::page('Sign in', null, null, 'website', [], false)]);
    }

    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors(['email' => 'These details do not match our records.'])->onlyInput('email');
        }

        $request->session()->regenerate();
        $this->trips->mergeGuestInto($request, $request->user());

        return redirect()->intended($request->user()->hasRole('admin') ? route('admin.dashboard') : route('account.bookings'));
    }

    public function showRegister(): View
    {
        return view('auth.register', ['seo' => Seo::page('Create an account', null, null, 'website', [], false)]);
    }

    /** Website sign-up creates customer accounts. Partners and organizers apply through the contact form. */
    public function register(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|max:190|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'phone' => 'nullable|string|max:30',
        ]);

        $user = User::create($data);
        $user->roles()->attach(Role::where('name', 'customer')->firstOrFail());

        Auth::login($user);
        $request->session()->regenerate();
        $this->trips->mergeGuestInto($request, $user);

        return redirect()->route('account.bookings')->with('status', 'Welcome to Prestiva.');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }
}
