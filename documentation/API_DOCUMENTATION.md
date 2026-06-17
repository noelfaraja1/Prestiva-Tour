# Royal Tour East Africa 2027 - API Documentation

## Base URL
```
https://api.royaltoureastafrica.com/api/v1
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer {token}
```

## Response Format

All responses are in JSON format with the following structure:

### Success Response (2xx)
```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "timestamp": "2026-06-11T12:00:00Z"
}
```

### Error Response (4xx, 5xx)
```json
{
  "success": false,
  "error": "Error code",
  "message": "Error description",
  "errors": {},
  "timestamp": "2026-06-11T12:00:00Z"
}
```

---

## Authentication Endpoints

### User Registration
```
POST /auth/register
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "+255712345678",
  "password": "SecurePassword123!",
  "password_confirmation": "SecurePassword123!",
  "date_of_birth": "1990-01-15",
  "nationality": "TZ"
}

Response: 201 Created
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "first_name": "John",
      "last_name": "Doe",
      "email": "john@example.com",
      "created_at": "2026-06-11T12:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "User registered successfully"
}
```

### User Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePassword123!"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "john@example.com",
      "first_name": "John",
      "roles": ["Tourist", "Football_Fan"]
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Logout
```
POST /auth/logout
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Refresh Token
```
POST /auth/refresh
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## Tourism Endpoints

### Get All Attractions
```
GET /tourism/attractions?country_id=1&category=safari&page=1&per_page=15
Authorization: Bearer {token}

Query Parameters:
- country_id (optional): Filter by country
- category (optional): Filter by category
- search (optional): Full-text search
- page (optional): Page number (default: 1)
- per_page (optional): Items per page (default: 15)

Response: 200 OK
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "name": "Serengeti National Park",
        "country_id": 1,
        "category": "national_park",
        "description": "...",
        "entrance_fee": 50.00,
        "created_at": "2026-01-01T00:00:00Z"
      }
    ],
    "last_page": 5,
    "per_page": 15,
    "total": 72
  }
}
```

### Get Attraction Details
```
GET /tourism/attractions/{id}
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Serengeti National Park",
    "country_id": 1,
    "description": "Vast ecosystem in Tanzania",
    "entrance_fee": 50.00,
    "best_season_start": 6,
    "best_season_end": 10,
    "latitude": -2.33,
    "longitude": 34.83,
    "main_image_url": "https://..."
  }
}
```

### Get All Tours
```
GET /tourism/tours?tour_type=group&min_price=100&max_price=5000&page=1
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "name": "3-Day Serengeti Safari",
        "duration_days": 3,
        "price_per_person": 1500.00,
        "tour_type": "group",
        "difficulty_level": "moderate",
        "group_size": 10,
        "rating": 4.8,
        "total_reviews": 45,
        "created_at": "2026-01-01T00:00:00Z"
      }
    ]
  }
}
```

### Book a Tour
```
POST /tourism/tours/{id}/book
Authorization: Bearer {token}
Content-Type: application/json

{
  "departure_date": "2027-06-15",
  "number_of_people": 4
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "tour_id": 1,
    "departure_date": "2027-06-15",
    "number_of_people": 4,
    "total_price": 6000.00,
    "status": "PENDING",
    "booking_date": "2026-06-11T12:00:00Z"
  },
  "message": "Tour booked successfully"
}
```

### Add Tour Review
```
POST /tourism/tours/{id}/review
Authorization: Bearer {token}
Content-Type: application/json

{
  "rating": 5,
  "review_text": "Amazing experience! Highly recommended.",
  "would_recommend": true
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": 1,
    "tour_id": 1,
    "user_id": 1,
    "rating": 5,
    "review_text": "Amazing experience!",
    "created_at": "2026-06-11T12:00:00Z"
  }
}
```

---

## AFCON 2027 Endpoints

### Get All Teams
```
GET /afcon/teams
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Egypt",
      "country_id": 1,
      "coach_name": "Carlos Queiroz",
      "logo_url": "https://...",
      "founded_year": 1924
    }
  ]
}
```

### Get All Matches
```
GET /afcon/matches?status=SCHEDULED&round=group
Authorization: Bearer {token}

Query Parameters:
- status (optional): SCHEDULED, ONGOING, COMPLETED
- round (optional): group, round_16, quarter_final, semi_final, final
- page (optional): Page number

Response: 200 OK
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "home_team": { "id": 1, "name": "Egypt" },
        "away_team": { "id": 2, "name": "Mali" },
        "stadium": { "id": 1, "name": "National Stadium" },
        "match_date": "2027-01-09T20:00:00Z",
        "status": "SCHEDULED",
        "home_score": null,
        "away_score": null,
        "round": "group"
      }
    ]
  }
}
```

### Get Match Details
```
GET /afcon/matches/{id}
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": {
    "id": 1,
    "home_team": { "id": 1, "name": "Egypt", "players": [...] },
    "away_team": { "id": 2, "name": "Mali", "players": [...] },
    "stadium": { "id": 1, "name": "National Stadium", "capacity": 60000 },
    "match_date": "2027-01-09T20:00:00Z",
    "status": "SCHEDULED",
    "tickets": {
      "regular": { "price": 50, "available": 1000 },
      "vip": { "price": 150, "available": 200 }
    }
  }
}
```

### Book AFCON Tickets
```
POST /afcon/tickets/book
Authorization: Bearer {token}
Content-Type: application/json

{
  "match_id": 1,
  "ticket_id": 1,
  "quantity": 4
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "match_id": 1,
    "quantity": 4,
    "total_price": 200.00,
    "status": "PENDING"
  }
}
```

### Create Match Prediction
```
POST /afcon/predictions
Authorization: Bearer {token}
Content-Type: application/json

{
  "match_id": 1,
  "predicted_home_score": 2,
  "predicted_away_score": 1
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "match_id": 1,
    "predicted_home_score": 2,
    "predicted_away_score": 1,
    "predicted_result": "HOME_WIN"
  }
}
```

### Get Prediction Leaderboard
```
GET /afcon/predictions/leaderboard
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": [
    {
      "rank": 1,
      "user_name": "John Doe",
      "total_correct": 28,
      "points": 2800,
      "accuracy": 93.3
    }
  ]
}
```

### Join Fantasy League
```
POST /afcon/fantasy-leagues/{leagueId}/join
Authorization: Bearer {token}
Content-Type: application/json

{
  "team_name": "My Dream Team"
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": 1,
    "league_id": 1,
    "user_id": 1,
    "team_name": "My Dream Team",
    "total_points": 0,
    "joined_at": "2026-06-11T12:00:00Z"
  }
}
```

---

## Accommodation Endpoints

### Get All Accommodations
```
GET /accommodations?city_id=1&type=hotel&sort=-rating&page=1
Authorization: Bearer {token}

Query Parameters:
- city_id (optional): Filter by city
- type (optional): hotel, apartment, villa, lodge, hostel
- sort (optional): price, rating, -rating, -created_at
- page (optional): Page number

Response: 200 OK
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "name": "Serena Hotel",
        "type": "hotel",
        "city": { "id": 1, "name": "Dar es Salaam" },
        "star_rating": 5,
        "check_in_time": "14:00",
        "check_out_time": "11:00",
        "rating": 4.8,
        "total_reviews": 150
      }
    ]
  }
}
```

### Check Availability
```
GET /accommodations/{id}/availability?check_in_date=2027-06-15&check_out_date=2027-06-20
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": {
    "accommodation": { "id": 1, "name": "Serena Hotel" },
    "availability": [
      {
        "date": "2027-06-15",
        "available_rooms": 5,
        "price_per_night": 250.00
      }
    ]
  }
}
```

### Book Accommodation
```
POST /accommodations/{id}/book
Authorization: Bearer {token}
Content-Type: application/json

{
  "room_id": 1,
  "check_in_date": "2027-06-15",
  "check_out_date": "2027-06-20",
  "number_of_rooms": 2,
  "number_of_guests": 4
}

Response: 201 Created
{
  "success": true,
  "data": {
    "id": 1,
    "accommodation_id": 1,
    "check_in_date": "2027-06-15",
    "check_out_date": "2027-06-20",
    "total_price": 2500.00,
    "status": "PENDING"
  }
}
```

---

## Payment Endpoints

### Initiate Payment
```
POST /payments/initiate
Authorization: Bearer {token}
Content-Type: application/json

{
  "amount": 5000.00,
  "currency": "USD",
  "payment_method": "card",
  "related_booking_id": 1,
  "booking_type": "tour"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "transaction_id": "txn_1234567890",
    "amount": 5000.00,
    "payment_url": "https://checkout.stripe.com/pay/..."
  }
}
```

### Confirm Payment
```
POST /payments/confirm
Authorization: Bearer {token}
Content-Type: application/json

{
  "transaction_id": "txn_1234567890",
  "payment_token": "tok_visa"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "transaction_id": "txn_1234567890",
    "status": "COMPLETED",
    "confirmed_at": "2026-06-11T12:00:00Z"
  }
}
```

---

## Loyalty Endpoints

### Get Loyalty Points
```
GET /rewards/points
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "data": {
    "total_points": 2500,
    "available_points": 2000,
    "redeemed_points": 500,
    "loyalty_tier": "GOLD"
  }
}
```

### Redeem Points
```
POST /rewards/redeem
Authorization: Bearer {token}
Content-Type: application/json

{
  "points": 500,
  "redemption_type": "discount"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "points_redeemed": 500,
    "discount_value": 50.00,
    "remaining_points": 1500
  }
}
```

### Generate Referral Link
```
POST /rewards/referrals/generate
Authorization: Bearer {token}

Response: 201 Created
{
  "success": true,
  "data": {
    "referral_code": "RT-ABC123DEF456",
    "referral_url": "https://royaltoureastafrica.com/?ref=RT-ABC123DEF456"
  }
}
```

---

## Admin Endpoints

### Get Dashboard Stats
```
GET /admin/dashboard
Authorization: Bearer {token}
Required Role: administrator

Response: 200 OK
{
  "success": true,
  "data": {
    "total_users": 15000,
    "total_bookings": 8500,
    "total_revenue": 2500000.00,
    "pending_approvals": 45
  }
}
```

### Get Analytics
```
GET /admin/analytics?period=30days&type=bookings
Authorization: Bearer {token}
Required Role: administrator

Response: 200 OK
{
  "success": true,
  "data": {
    "period": "30days",
    "total_bookings": 1200,
    "revenue": 450000.00,
    "average_booking_value": 375.00,
    "daily_data": [...]
  }
}
```

---

## Error Codes

| Code | Message | Status |
|------|---------|--------|
| AUTH_001 | Invalid credentials | 401 |
| AUTH_002 | Token expired | 401 |
| AUTH_003 | Unauthorized | 403 |
| VALIDATION_001 | Invalid input | 422 |
| RESOURCE_001 | Resource not found | 404 |
| SERVER_001 | Internal server error | 500 |
| RATE_LIMIT_001 | Rate limit exceeded | 429 |

---

## Rate Limiting

- **Default**: 100 requests per hour
- **Authenticated**: 500 requests per hour
- **Admin**: Unlimited

---

## Pagination

All list endpoints support pagination:

```
GET /endpoint?page=1&per_page=15

Response includes:
{
  "current_page": 1,
  "data": [...],
  "last_page": 5,
  "per_page": 15,
  "total": 72
}
```

---

## Filtering

Most endpoints support filtering via query parameters:

```
GET /endpoint?column=value&status=active&sort=-created_at

Operators:
- Exact: ?column=value
- Range: ?min_price=100&max_price=500
- Search: ?search=keyword
- Sort: ?sort=column or ?sort=-column (descending)
```

---

## Sorting

Sorting is supported with the `sort` parameter:

```
?sort=name               # Ascending
?sort=-created_at        # Descending
?sort=rating,-price      # Multiple fields
```

---

**Last Updated**: June 11, 2026
**Version**: 1.0.0
**Status**: Production Ready
