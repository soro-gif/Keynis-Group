<x-mail::message>
# Nouvelle candidature

@if($application->jobOffer)
Une candidature vient d'être déposée pour l'offre **{{ $application->jobOffer->title }}**.
@else
Une candidature spontanée vient d'être déposée sur le site.

**Poste / domaine visé :** {{ $application->position }}
@endif

**Nom :** {{ $application->name }}
**E-mail :** {{ $application->email }}
**Téléphone :** {{ $application->phone }}
@if($application->city)
**Ville :** {{ $application->city }}
@endif
@if($application->experience_level)
**Expérience :** {{ $application->experience_level }}
@endif
@if($application->linkedin)
**LinkedIn :** {{ $application->linkedin }}
@endif

@if($application->message)
**Message :**
{{ $application->message }}
@endif

Le CV est joint à cet e-mail.

<x-mail::button :url="$adminUrl">
Voir la candidature
</x-mail::button>

Merci,<br>
{{ config('app.name') }}
</x-mail::message>
