<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class JobOffer extends Model
{
    public const CONTRACT_TYPES = ['CDI', 'CDD', 'Stage', 'Alternance', 'Consultant / Freelance'];

    public const EXPERIENCE_LEVELS = ['Débutant (0-2 ans)', 'Confirmé (3-5 ans)', 'Senior (5 ans et +)'];

    protected $fillable = [
        'title',
        'department',
        'location',
        'contract_type',
        'experience_level',
        'summary',
        'missions',
        'profile',
        'benefits',
        'deadline',
        'is_published',
    ];

    protected $casts = [
        'deadline' => 'date:Y-m-d',
        'is_published' => 'boolean',
    ];

    protected $appends = ['is_open'];

    protected static function booted(): void
    {
        // Le slug est figé à la création : modifier le titre ne casse pas les liens partagés.
        static::creating(function (JobOffer $offer) {
            $base = Str::slug($offer->title) ?: 'offre';
            $slug = $base;
            $i = 2;

            while (static::where('slug', $slug)->exists()) {
                $slug = "{$base}-{$i}";
                $i++;
            }

            $offer->slug = $slug;
        });
    }

    public function applications(): HasMany
    {
        return $this->hasMany(JobApplication::class);
    }

    /** Offres publiées dont la date limite n'est pas dépassée. */
    public function scopeOpen(Builder $query): Builder
    {
        return $query->where('is_published', true)
            ->where(fn ($q) => $q->whereNull('deadline')->orWhereDate('deadline', '>=', today()));
    }

    public function getIsOpenAttribute(): bool
    {
        return $this->is_published && (! $this->deadline || $this->deadline->gte(today()));
    }
}
