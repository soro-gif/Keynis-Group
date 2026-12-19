<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Support\Seo;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Projects/Index', [
            'projects' => Project::where('status', 'publie')
                ->latest('project_date')
                ->get(),
        ]);
    }

    public function show(string $slug): Response
    {
        $project = Project::where('slug', $slug)
            ->where('status', 'publie')
            ->firstOrFail();

        return Inertia::render('Projects/Show', [
            'seo' => Seo::for(request(), $project->title, $project->problem ?: "{$project->title} — un projet réalisé par Keynis Trading & Logistics Group."),
            'project' => $project,
        ]);
    }
}
