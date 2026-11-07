<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use App\Models\JobOffer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class JobApplicationController extends Controller
{
    public function index(Request $request): Response
    {
        $applications = JobApplication::query()
            ->when($request->status, fn ($query, $status) => $query->where('status', $status))
            ->when($request->offer, fn ($query, $offer) => $offer === 'spontanee'
                ? $query->whereNull('job_offer_id')
                : $query->where('job_offer_id', $offer))
            ->with('jobOffer:id,title')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/JobApplications/Index', [
            'applications' => $applications,
            'offers' => JobOffer::latest()->get(['id', 'title']),
            'filters' => $request->only(['status', 'offer']),
        ]);
    }

    public function show(JobApplication $jobApplication): Response
    {
        return Inertia::render('Admin/JobApplications/Show', [
            'application' => $jobApplication->load('jobOffer:id,title,slug'),
        ]);
    }

    public function update(Request $request, JobApplication $jobApplication): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:nouveau,en_etude,entretien,retenu,non_retenu'],
        ]);

        $jobApplication->update($validated);

        return back()->with('success', 'Statut de la candidature mis à jour.');
    }

    public function download(JobApplication $jobApplication, string $type): StreamedResponse
    {
        $path = $type === 'lettre' ? $jobApplication->cover_letter : $jobApplication->cv;
        abort_unless($path && Storage::disk('local')->exists($path), 404);

        $label = $type === 'lettre' ? 'Lettre de motivation' : 'CV';

        return Storage::disk('local')->download(
            $path,
            "{$label} - {$jobApplication->name}.".pathinfo($path, PATHINFO_EXTENSION),
        );
    }

    public function destroy(JobApplication $jobApplication): RedirectResponse
    {
        Storage::disk('local')->delete(array_filter([$jobApplication->cv, $jobApplication->cover_letter]));
        $jobApplication->delete();

        return redirect()->route('admin.job-applications.index')->with('success', 'Candidature supprimée.');
    }
}
