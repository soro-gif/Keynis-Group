import { useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';
import Icon from '@/Components/Site/Icon';

/**
 * Formulaire de candidature : rattaché à une offre (offer) ou spontané (sans offer).
 * Le succès est signalé par le flash `success` renvoyé par CareerController@apply.
 */
export default function JobApplicationForm({ offer = null, experienceLevels = [] }) {
    const { flash } = usePage().props;
    const [sent, setSent] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        job_offer_id: offer?.id ?? '',
        name: '',
        email: '',
        phone: '',
        city: '',
        position: '',
        experience_level: '',
        linkedin: '',
        message: '',
        cv: null,
        cover_letter: null,
        consent: false,
    });

    function submit(e) {
        e.preventDefault();
        post('/recrutement/candidature', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setSent(true);
            },
        });
    }

    if (sent) {
        return (
            <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Icon name="check" className="h-7 w-7" />
                </span>
                <p className="mt-4 text-lg font-bold text-keynis-navy">Candidature envoyée</p>
                <p className="mx-auto mt-2 max-w-md text-slate-600">
                    {flash?.success ?? 'Notre équipe RH reviendra vers vous si votre profil correspond à nos besoins.'}
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={submit} noValidate className="space-y-5">
            {errors.job_offer_id && (
                <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-keynis-red">{errors.job_offer_id}</p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Nom & prénoms" required error={errors.name}>
                    <input value={data.name} onChange={(e) => setData('name', e.target.value)} autoComplete="name" required className="input" />
                </Field>
                <Field label="E-mail" required error={errors.email}>
                    <input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} autoComplete="email" required className="input" />
                </Field>
                <Field label="Téléphone" required error={errors.phone}>
                    <input type="tel" value={data.phone} onChange={(e) => setData('phone', e.target.value)} autoComplete="tel" placeholder="Ex : 07 15 25 89 89" required className="input" />
                </Field>
                <Field label="Ville de résidence" error={errors.city}>
                    <input value={data.city} onChange={(e) => setData('city', e.target.value)} autoComplete="address-level2" placeholder="Ex : Abidjan" className="input" />
                </Field>
                {!offer && (
                    <Field label="Poste ou domaine visé" required error={errors.position}>
                        <input value={data.position} onChange={(e) => setData('position', e.target.value)} placeholder="Ex : Logisticien, commercial export…" required className="input" />
                    </Field>
                )}
                <Field label="Niveau d'expérience" error={errors.experience_level}>
                    <select value={data.experience_level} onChange={(e) => setData('experience_level', e.target.value)} className="input">
                        <option value="">Sélectionner…</option>
                        {experienceLevels.map((level) => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </Field>
                <Field label="Profil LinkedIn" error={errors.linkedin} className={offer ? '' : 'sm:col-span-2'}>
                    <input type="url" value={data.linkedin} onChange={(e) => setData('linkedin', e.target.value)} placeholder="https://linkedin.com/in/…" className="input" />
                </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FileField
                    label="CV"
                    required
                    file={data.cv}
                    onChange={(file) => setData('cv', file)}
                    error={errors.cv}
                />
                <FileField
                    label="Lettre de motivation"
                    file={data.cover_letter}
                    onChange={(file) => setData('cover_letter', file)}
                    error={errors.cover_letter}
                />
            </div>

            <Field label="Message" error={errors.message}>
                <textarea
                    value={data.message}
                    onChange={(e) => setData('message', e.target.value)}
                    rows={4}
                    placeholder="Présentez-vous en quelques lignes, vos motivations, votre disponibilité…"
                    className="input"
                />
            </Field>

            <div>
                <label className="flex items-start gap-3 text-sm text-slate-600">
                    <input
                        type="checkbox"
                        checked={data.consent}
                        onChange={(e) => setData('consent', e.target.checked)}
                        className="mt-0.5 h-5 w-5 rounded border-slate-300 text-keynis-red focus:ring-keynis-red"
                    />
                    <span>
                        J'accepte que KEYNIS TRADING & LOGISTICS GROUP conserve mes données et mon CV pour étudier ma candidature
                        et me recontacter dans le cadre d'un recrutement. <span className="text-keynis-red">*</span>
                    </span>
                </label>
                {errors.consent && <span className="mt-1 block text-xs text-keynis-red">{errors.consent}</span>}
            </div>

            <button type="submit" disabled={processing} className="btn-primary w-full sm:w-auto disabled:cursor-wait disabled:opacity-60">
                {processing ? 'Envoi en cours…' : 'Envoyer ma candidature'}
            </button>
        </form>
    );
}

function Field({ label, required, error, className = '', children }) {
    return (
        <label className={`block ${className}`}>
            <span className="mb-1 block text-sm font-semibold text-keynis-navy">
                {label}
                {required && <span className="text-keynis-red"> *</span>}
            </span>
            {children}
            {error && <span className="mt-1 block text-xs text-keynis-red">{error}</span>}
        </label>
    );
}

function FileField({ label, required, file, onChange, error }) {
    return (
        <div>
            <span className="mb-1 block text-sm font-semibold text-keynis-navy">
                {label}
                {required && <span className="text-keynis-red"> *</span>}
            </span>
            <label
                className={`flex min-h-[88px] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed px-4 py-4 text-center text-sm transition-colors focus-within:border-keynis-navy hover:border-keynis-navy ${error ? 'border-keynis-red bg-red-50/50' : file ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-300 bg-white'}`}
            >
                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => onChange(e.target.files[0] ?? null)}
                    className="sr-only"
                />
                <Icon name={file ? 'check' : 'upload'} className={`h-6 w-6 ${file ? 'text-emerald-600' : 'text-slate-400'}`} />
                {file ? (
                    <span className="max-w-full truncate font-semibold text-keynis-navy">{file.name}</span>
                ) : (
                    <span className="font-semibold text-keynis-navy">Choisir un fichier</span>
                )}
                <span className="text-xs text-slate-500">PDF ou Word, 5 Mo max.</span>
            </label>
            {error && <span className="mt-1 block text-xs text-keynis-red">{error}</span>}
        </div>
    );
}
