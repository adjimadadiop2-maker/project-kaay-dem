<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReviewRequest;
use App\Http\Resources\ReviewResource;
use App\Models\Reservation;
use App\Models\Review;

class ReviewController extends Controller
{
    /** Notation du conducteur après trajet terminé (EF-07) */
    public function store(StoreReviewRequest $request, Reservation $reservation)
    {
        $this->authorize('create', [Review::class, $reservation]);

        $review = Review::create([
            'reservation_id' => $reservation->id,
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        return new ReviewResource($review);
    }
}
