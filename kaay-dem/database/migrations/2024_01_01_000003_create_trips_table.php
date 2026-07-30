<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('trips', function (Blueprint $table) {
            $table->id();
            $table->foreignId('driver_id')->constrained('users')->cascadeOnDelete();
            $table->string('departure_city');
            $table->string('arrival_city');
            $table->json('stops')->nullable();
            $table->dateTime('departure_datetime');
            $table->unsignedTinyInteger('total_seats');
            $table->unsignedTinyInteger('available_seats');
            $table->decimal('price_per_seat', 8, 2);
            $table->string('status')->default('scheduled');
            $table->timestamps();
            $table->softDeletes();

            $table->index(['departure_city', 'arrival_city', 'departure_datetime']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('trips');
    }
};
