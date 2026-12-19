<?php

namespace App\Http\Controllers;

use App\Mail\JobApplicationSubmitted;
use App\Models\JobApplication;
use App\Models\JobOffer;
use App\Support\Seo;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class CareerController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Careers/Index', [
            'offers' => JobOffer::open()
                ->latest()
                ->get(['id', 'title', 'slug', 'department', 'location', 'contract_type', 'experience_level', 'summary', 'deadline', 'is_published', 'created_at']),
            'experienceLevels' => JobOffer::EXPERIENCE_LEVELS,
        ]);
    }

    public function show(JobOffer $jobOffer): Response
    {
        abort_unless($jobOffer->is_published, 404);

        return Inertia::render('Careers/Show', [
            'seo' => Seo::for(request(), "{$jobOffer->title} — Recrutement", $jobOffer->summary),
            'offer' => $jobOffer,
            'others' => JobOffer::open()
                ->where('id', '!=', $jobOffer->id)
                ->latest()
                ->limit(3)
                ->get(['id', 'title', 'slug', 'location', 'contract_type', 'deadline', 'is_published']),
            'experienceLevels' => JobOffer::EXPERIENCE_LEVELS,
        ]);
    }

    public function apply(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'job_offer_id' => ['nullable', Rule::exists('job_offers', 'id')->where('is_published', true)],
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:50', 'regex:/^[0-9+\-\s()]{6,20}$/'],
            'city' => ['nullable', 'string', 'max:255'],
            'position' => ['required_without:job_offer_id', 'nullable', 'string', 'max:255'],
            'experience_level' => ['nullable', Rule::in(JobOffer::EXPERIENCE_LEVELS)],
            'linkedin' => ['nullable', 'url', 'max:255'],
            'message' => ['nullable', 'string', 'max:5000'],
            'cv' => ['required', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
            'cover_letter' => ['nullable', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
            'consent' => ['accepted'],
        ], [
            'phone.regex' => 'Le numéro de téléphone n\'est pas valide.',
            'position.required_without' => 'Indiquez le poste ou le domaine visé.',
            'cv.required' => 'Merci de joindre votre CV.',
            'cv.mimes' => 'Le CV doit être au format PDF ou Word.',
            'cv.max' => 'Le CV ne doit pas dépasser 5 Mo.',
            'cover_letter.mimes' => 'La lettre de motivation doit être au format PDF ou Word.',
            'cover_letter.max' => 'La lettre de motivation ne doit pas dépasser 5 Mo.',
            'linkedin.url' => 'Le lien LinkedIn doit être une adresse complète (https://…).',
            'consent.accepted' => 'Vous devez accepter le traitement de vos données pour postuler.',
        ]);

        if (($validated['job_offer_id'] ?? null) && ! JobOffer::find($validated['job_offer_id'])->is_open) {
            throw ValidationException::withMessages([
                'job_offer_id' => 'Cette offre n\'accepte plus de candidatures.',
            ]);
        }

        // Les CV contiennent des données personnelles : disque privé, téléchargement réservé à l'admin.
        $validated['cv'] = $request->file('cv')->store('applications', 'local');
        if ($request->hasFile('cover_letter')) {
            $validated['cover_letter'] = $request->file('cover_letter')->store('applications', 'local');
        }
        unset($validated['consent']);

        $application = JobApplication::create($validated);
        $application->load('jobOffer:id,title');

        try {
            Mail::to('recrutement@keynisgroup.ci')->send(new JobApplicationSubmitted($application));
        } catch (\Throwable $e) {
            Log::error('Échec de l\'envoi du mail de notification (candidature)', [
                'job_application_id' => $application->id,
                'error' => $e->getMessage(),
            ]);
        }

        return back()->with('success', 'Votre candidature a bien été envoyée. Notre équipe RH reviendra vers vous si votre profil correspond à nos besoins.');
    }
}
