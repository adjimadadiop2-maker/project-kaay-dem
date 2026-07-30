<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTripRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'departure_city' => ['sometimes', 'string', 'max:100'],
            'arrival_city' => ['sometimes', 'string', 'max:100'],
            'stops' => ['sometimes', 'array'],
            'departure_datetime' => ['sometimes', 'date', 'after:now'],
            'total_seats' => ['sometimes', 'integer', 'min:1', 'max:8'],
            'price_per_seat' => ['sometimes', 'numeric', 'min:0'],
        ];
    }
}
