<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'slug',
        'tagline',
        'description',
        'thumbnail_url',
        'app_url',
        'demo_url',
        'launch_status',
        'pricing_label',
        'highlights',
        'is_featured',
        'status',
        'order_number',
    ];

    protected $casts = [
        'highlights' => 'array',
        'is_featured' => 'boolean',
        'order_number' => 'integer',
    ];

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', 'published');
    }
}
