<?php

namespace App\Mail;

use App\Models\JobApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class JobApplicationSubmitted extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public JobApplication $application)
    {
    }

    public function envelope(): Envelope
    {
        $target = $this->application->jobOffer?->title ?? "Candidature spontanée — {$this->application->position}";

        return new Envelope(
            subject: "Nouvelle candidature — {$target}",
            replyTo: [$this->application->email],
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.job-application-submitted',
            with: [
                'application' => $this->application,
                'adminUrl' => route('admin.job-applications.show', $this->application),
            ],
        );
    }

    public function attachments(): array
    {
        return [
            Attachment::fromStorageDisk('local', $this->application->cv)
                ->as('CV - '.$this->application->name.'.'.pathinfo($this->application->cv, PATHINFO_EXTENSION)),
        ];
    }
}
