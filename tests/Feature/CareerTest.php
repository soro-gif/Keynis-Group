<?php

namespace Tests\Feature;

use App\Mail\JobApplicationSubmitted;
use App\Models\JobApplication;
use App\Models\JobOffer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CareerTest extends TestCase
{
    use RefreshDatabase;

    private function offer(array $attributes = []): JobOffer
    {
        return JobOffer::create([
            'title' => 'Responsable logistique',
            'location' => 'Abidjan',
            'contract_type' => 'CDI',
            'summary' => 'Piloter les opérations de transport et de stockage.',
            'is_published' => true,
            ...$attributes,
        ]);
    }

    private function payload(array $overrides = []): array
    {
        return [
            'name' => 'Awa Koné',
            'email' => 'awa@example.com',
            'phone' => '07 15 25 89 89',
            'cv' => UploadedFile::fake()->create('cv.pdf', 200, 'application/pdf'),
            'consent' => true,
            ...$overrides,
        ];
    }

    public function test_index_lists_only_open_offers(): void
    {
        $open = $this->offer();
        $this->offer(['title' => 'Brouillon', 'is_published' => false]);
        $this->offer(['title' => 'Expirée', 'deadline' => now()->subDay()->toDateString()]);

        $this->get('/recrutement')->assertInertia(fn (Assert $page) => $page
            ->component('Careers/Index')
            ->has('offers', 1)
            ->where('offers.0.slug', $open->slug));
    }

    public function test_unpublished_offer_is_not_found(): void
    {
        $offer = $this->offer(['is_published' => false]);

        $this->get("/recrutement/{$offer->slug}")->assertNotFound();
    }

    public function test_candidate_can_apply_to_an_offer(): void
    {
        Storage::fake('local');
        Mail::fake();
        $offer = $this->offer();

        $this->post('/recrutement/candidature', $this->payload(['job_offer_id' => $offer->id]))
            ->assertSessionHasNoErrors()
            ->assertRedirect();

        $application = JobApplication::sole();
        $this->assertSame($offer->id, $application->job_offer_id);
        Storage::disk('local')->assertExists($application->cv);
        Mail::assertSent(JobApplicationSubmitted::class, fn ($mail) => $mail->hasTo('recrutement@keynisgroup.ci'));
    }

    public function test_spontaneous_application_requires_a_position(): void
    {
        Storage::fake('local');

        $this->post('/recrutement/candidature', $this->payload())
            ->assertSessionHasErrors('position');
    }

    public function test_closed_offer_rejects_applications(): void
    {
        Storage::fake('local');
        $offer = $this->offer(['deadline' => now()->subDay()->toDateString()]);

        $this->post('/recrutement/candidature', $this->payload(['job_offer_id' => $offer->id]))
            ->assertSessionHasErrors('job_offer_id');

        $this->assertDatabaseCount('job_applications', 0);
    }

    public function test_cv_download_is_reserved_to_admins(): void
    {
        Storage::fake('local');
        Storage::disk('local')->put('applications/cv.pdf', 'pdf');
        $application = JobApplication::create([
            'name' => 'Awa Koné',
            'email' => 'awa@example.com',
            'phone' => '0715258989',
            'position' => 'Logisticien',
            'cv' => 'applications/cv.pdf',
        ]);
        $url = "/admin/recrutement/candidatures/{$application->id}/fichier/cv";

        $this->get($url)->assertRedirect('/login');
        $this->actingAs(User::factory()->create())->get($url)->assertForbidden();

        $admin = User::factory()->create(['role' => 'admin']);
        $this->actingAs($admin)->get($url)->assertOk()->assertDownload();
    }
}
