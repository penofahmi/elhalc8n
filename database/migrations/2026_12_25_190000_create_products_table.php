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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('tagline')->nullable();
            $table->longText('description')->nullable();
            $table->string('thumbnail_url')->nullable();
            $table->string('app_url')->nullable();
            $table->string('demo_url')->nullable();
            $table->enum('launch_status', ['live', 'beta', 'coming_soon'])->default('coming_soon');
            $table->string('pricing_label')->nullable();
            $table->json('highlights')->nullable();
            $table->boolean('is_featured')->default(true);
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->integer('order_number')->default(0);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
