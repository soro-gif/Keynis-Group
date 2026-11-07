<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JobOffer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class JobOfferController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/JobOffers/Index', [
            'offers' => JobOffer::withCount('applications')->latest()->paginate(10),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/JobOffers/Form', $this->formOptions());
    }

    public function store(Request $request): RedirectResponse
    {
        JobOffer::create($this->validated($request));

        return redirect()->route('admin.job-offers.index')->with('success', 'Offre créée.');
    }

    public function edit(JobOffer $jobOffer): Response
    {
        return Inertia::render('Admin/JobOffers/Form', [
            'offer' => $jobOffer,
            ...$this->formOptions(),
        ]);
    }

    public function update(Request $request, JobOffer $jobOffer): RedirectResponse
    {
        $jobOffer->update($this->validated($request));

        return redirect()->route('admin.job-offers.index')->with('success', 'Offre mise à jour.');
    }

    public function destroy(JobOffer $jobOffer): RedirectResponse
    {
        // Les candidatures liées sont conservées (job_offer_id passe à null).
        $jobOffer->delete();

        return redirect()->route('admin.job-offers.index')->with('success', 'Offre supprimée.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'department' => ['nullable', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
            'contract_type' => ['required', Rule::in(JobOffer::CONTRACT_TYPES)],
            'experience_level' => ['nullable', Rule::in(JobOffer::EXPERIENCE_LEVELS)],
            'summary' => ['required', 'string', 'max:1000'],
            'missions' => ['nullable', 'string', 'max:10000'],
            'profile' => ['nullable', 'string', 'max:10000'],
            'benefits' => ['nullable', 'string', 'max:5000'],
            'deadline' => ['nullable', 'date'],
            'is_published' => ['boolean'],
        ]);
    }

    private function formOptions(): array
    {
        return [
            'contractTypes' => JobOffer::CONTRACT_TYPES,
            'experienceLevels' => JobOffer::EXPERIENCE_LEVELS,
        ];
    }
}
