<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTripRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // la policy Trip::create fait le contrôle métier (conducteur validé)
    }

    public function rules(): array
    {
        return [
            'departure_city' => ['required', 'string', 'max:100'],
            'arrival_city' => ['required', 'string', 'max:100', 'different:departure_city'],
            'stops' => ['sometimes', 'array'],
            'stops.*' => ['string', 'max:100'],
            'departure_datetime' => ['required', 'date', 'after:now'],
            'total_seats' => ['required', 'integer', 'min:1', 'max:8'],
            'price_per_seat' => ['required', 'numeric', 'min:0'],
        ];
    }
}
