<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AFCONTeam extends Model
{
    use HasFactory;

    protected $table = 'afcon_teams';

    protected $fillable = [
        'name',
        'country_id',
        'coach_name',
        'logo_url',
        'description',
        'founded_year',
    ];

    public $timestamps = true;

    public function country()
    {
        return $this->belongsTo(Country::class);
    }

    public function players()
    {
        return $this->hasMany(AFCONPlayer::class, 'team_id');
    }

    public function homeMatches()
    {
        return $this->hasMany(AFCONMatch::class, 'home_team_id');
    }

    public function awayMatches()
    {
        return $this->hasMany(AFCONMatch::class, 'away_team_id');
    }

    public function discussions()
    {
        return $this->hasMany(AFCONFanDiscussion::class, 'team_id');
    }
}

class AFCONMatch extends Model
{
    use HasFactory;

    protected $table = 'afcon_matches';

    protected $fillable = [
        'home_team_id',
        'away_team_id',
        'stadium_id',
        'match_date',
        'status',
        'home_score',
        'away_score',
        'match_type',
        'group_name',
        'round',
    ];

    protected $casts = [
        'match_date' => 'datetime',
    ];

    public function homeTeam()
    {
        return $this->belongsTo(AFCONTeam::class, 'home_team_id');
    }

    public function awayTeam()
    {
        return $this->belongsTo(AFCONTeam::class, 'away_team_id');
    }

    public function stadium()
    {
        return $this->belongsTo(AFCONStadium::class);
    }

    public function tickets()
    {
        return $this->hasMany(AFCONTicket::class, 'match_id');
    }

    public function bookings()
    {
        return $this->hasMany(AFCONBooking::class, 'match_id');
    }

    public function predictions()
    {
        return $this->hasMany(AFCONPrediction::class, 'match_id');
    }
}

class AFCONTicket extends Model
{
    use HasFactory;

    protected $table = 'afcon_tickets';

    protected $fillable = [
        'match_id',
        'ticket_type',
        'seat_category',
        'section',
        'seat_number',
        'price',
        'quantity_available',
        'quantity_sold',
        'is_available',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_available' => 'boolean',
    ];

    public function match()
    {
        return $this->belongsTo(AFCONMatch::class);
    }

    public function bookings()
    {
        return $this->hasMany(AFCONBooking::class, 'ticket_id');
    }

    public function getAvailableQuantity()
    {
        return $this->quantity_available - $this->quantity_sold;
    }
}

class AFCONBooking extends Model
{
    use HasFactory;

    protected $table = 'afcon_bookings';

    protected $fillable = [
        'user_id',
        'match_id',
        'ticket_id',
        'quantity',
        'total_price',
        'status',
        'transaction_id',
        'booking_date',
    ];

    protected $casts = [
        'total_price' => 'decimal:2',
        'booking_date' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function match()
    {
        return $this->belongsTo(AFCONMatch::class);
    }

    public function ticket()
    {
        return $this->belongsTo(AFCONTicket::class);
    }

    public function transaction()
    {
        return $this->hasOne(Transaction::class);
    }
}

class Tour extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'tour_operator_id',
        'description',
        'duration_days',
        'start_city_id',
        'end_city_id',
        'tour_type',
        'group_size',
        'difficulty_level',
        'price_per_person',
        'image_url',
        'is_active',
        'rating',
        'total_reviews',
    ];

    protected $casts = [
        'price_per_person' => 'decimal:2',
        'is_active' => 'boolean',
        'rating' => 'decimal:2',
    ];

    public function tourOperator()
    {
        return $this->belongsTo(User::class, 'tour_operator_id');
    }

    public function itineraries()
    {
        return $this->hasMany(TourItinerary::class);
    }

    public function bookings()
    {
        return $this->hasMany(TourBooking::class);
    }

    public function reviews()
    {
        return $this->hasMany(TourReview::class);
    }

    public function startCity()
    {
        return $this->belongsTo(City::class, 'start_city_id');
    }

    public function endCity()
    {
        return $this->belongsTo(City::class, 'end_city_id');
    }

    public function getAverageRating()
    {
        return $this->reviews()->avg('rating');
    }
}

class Accommodation extends Model
{
    use HasFactory;

    protected $fillable = [
        'owner_id',
        'name',
        'type',
        'city_id',
        'country_id',
        'address',
        'latitude',
        'longitude',
        'star_rating',
        'description',
        'check_in_time',
        'check_out_time',
        'main_image_url',
        'is_active',
        'rating',
        'total_reviews',
    ];

    protected $casts = [
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'is_active' => 'boolean',
        'rating' => 'decimal:2',
    ];

    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    public function city()
    {
        return $this->belongsTo(City::class);
    }

    public function country()
    {
        return $this->belongsTo(Country::class);
    }

    public function rooms()
    {
        return $this->hasMany(AccommodationRoom::class);
    }

    public function bookings()
    {
        return $this->hasMany(AccommodationBooking::class);
    }

    public function reviews()
    {
        return $this->hasMany(AccommodationReview::class);
    }

    public function amenities()
    {
        return $this->hasMany(AccommodationAmenity::class);
    }
}

class Investment extends Model
{
    use HasFactory;

    protected $fillable = [
        'seller_id',
        'category_id',
        'title',
        'description',
        'min_investment',
        'max_investment',
        'required_capital',
        'current_raised',
        'expected_roi',
        'investment_period',
        'risk_level',
        'location',
        'documents',
        'status',
        'verified_by',
        'verification_date',
    ];

    protected $casts = [
        'min_investment' => 'decimal:2',
        'max_investment' => 'decimal:2',
        'required_capital' => 'decimal:2',
        'current_raised' => 'decimal:2',
        'expected_roi' => 'decimal:2',
        'documents' => 'json',
        'verification_date' => 'datetime',
    ];

    public function seller()
    {
        return $this->belongsTo(User::class, 'seller_id');
    }

    public function category()
    {
        return $this->belongsTo(InvestmentCategory::class);
    }

    public function applications()
    {
        return $this->hasMany(InvestmentApplication::class);
    }

    public function meetings()
    {
        return $this->hasMany(InvestmentMeeting::class);
    }

    public function analytics()
    {
        return $this->hasOne(InvestmentAnalytics::class);
    }

    public function verifier()
    {
        return $this->belongsTo(User::class, 'verified_by');
    }

    public function getRoiPercentage()
    {
        return $this->expected_roi;
    }

    public function getFundingPercentage()
    {
        return ($this->current_raised / $this->required_capital) * 100;
    }
}

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'transaction_type',
        'amount',
        'currency',
        'payment_method_id',
        'related_booking_id',
        'reference_id',
        'status',
        'metadata',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'metadata' => 'json',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function paymentMethod()
    {
        return $this->belongsTo(PaymentMethod::class);
    }
}

class UserPoints extends Model
{
    use HasFactory;

    protected $table = 'user_points';

    protected $fillable = [
        'user_id',
        'total_points',
        'available_points',
        'redeemed_points',
        'loyalty_tier',
        'tier_since',
    ];

    protected $casts = [
        'tier_since' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function transactions()
    {
        return $this->hasMany(PointTransaction::class, 'user_id', 'user_id');
    }

    public function addPoints($amount, $reason = null)
    {
        $this->increment('total_points', $amount);
        $this->increment('available_points', $amount);
        
        PointTransaction::create([
            'user_id' => $this->user_id,
            'action_type' => 'EARNED',
            'points_amount' => $amount,
            'reason' => $reason,
        ]);
    }

    public function redeemPoints($amount)
    {
        if ($this->available_points >= $amount) {
            $this->decrement('available_points', $amount);
            $this->increment('redeemed_points', $amount);
            
            PointTransaction::create([
                'user_id' => $this->user_id,
                'action_type' => 'REDEEMED',
                'points_amount' => $amount,
            ]);
            return true;
        }
        return false;
    }
}
