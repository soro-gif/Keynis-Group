<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JobApplication extends Model
{
    protected $fillable = [
        'job_offer_id',
        'name',
        'email',
        'phone',
        'city',
        'position',
        'experience_level',
        'linkedin',
        'message',
        'cv',
        'cover_letter',
        'status',
    ];

    public function jobOffer(): BelongsTo
    {
        return $this->belongsTo(JobOffer::class);
    }

    /**
     * Même garde que Partner : un octet non UTF-8 collé depuis Word casserait
     * json_encode() sur toute page listant cet enregistrement.
     */
    public function setAttribute($key, $value)
    {
        if (is_string($value) && $value !== '' && ! mb_check_encoding($value, 'UTF-8')) {
            $value = mb_convert_encoding($value, 'UTF-8', 'Windows-1252');
        }

        return parent::setAttribute($key, $value);
    }
}
