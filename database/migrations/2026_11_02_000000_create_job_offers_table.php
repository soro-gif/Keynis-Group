<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('job_offers', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('department')->nullable();
            $table->string('location');
            $table->string('contract_type');
            $table->string('experience_level')->nullable();
            $table->text('summary');
            $table->text('missions')->nullable();
            $table->text('profile')->nullable();
            $table->text('benefits')->nullable();
            $table->date('deadline')->nullable();
            $table->boolean('is_published')->default(false);
            $table->timestamps();
        });

        Schema::create('job_applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('job_offer_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name');
            $table->string('email');
            $table->string('phone');
            $table->string('city')->nullable();
            $table->string('position')->nullable();
            $table->string('experience_level')->nullable();
            $table->string('linkedin')->nullable();
            $table->text('message')->nullable();
            $table->string('cv');
            $table->string('cover_letter')->nullable();
            $table->enum('status', ['nouveau', 'en_etude', 'entretien', 'retenu', 'non_retenu'])->default('nouveau');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_applications');
        Schema::dropIfExists('job_offers');
    }
};
