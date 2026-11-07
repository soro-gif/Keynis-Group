import { useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field from '@/Components/Form/Field';

export default function AdminJobOfferForm({ offer, contractTypes, experienceLevels }) {
    const isEdit = !!offer;

    const { data, setData, post, put, processing, errors } = useForm({
        title: offer?.title ?? '',
        department: offer?.department ?? '',
        location: offer?.location ?? 'Abidjan',
        contract_type: offer?.contract_type ?? contractTypes[0],
        experience_level: offer?.experience_level ?? '',
        summary: offer?.summary ?? '',
        missions: offer?.missions ?? '',
        profile: offer?.profile ?? '',
        benefits: offer?.benefits ?? '',
        deadline: offer?.deadline ?? '',
        is_published: offer?.is_published ?? false,
    });

    function submit(e) {
        e.preventDefault();
        if (isEdit) {
            put(`/admin/recrutement/offres/${offer.id}`);
        } else {
            post('/admin/recrutement/offres');
        }
    }

    return (
        <AdminLayout title={isEdit ? `Modifier · ${offer.title}` : "Nouvelle offre d'emploi"}>
            <form onSubmit={submit} className="max-w-3xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
                <Field label="Intitulé du poste *" error={errors.title}>
                    <input value={data.title} onChange={(e) => setData('title', e.target.value)} placeholder="Ex : Responsable logistique" className="input" />
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Pôle / département" error={errors.department}>
                        <input value={data.department} onChange={(e) => setData('department', e.target.value)} placeholder="Ex : Logistics & Supply Chain" className="input" />
                    </Field>
                    <Field label="Lieu *" error={errors.location}>
                        <input value={data.location} onChange={(e) => setData('location', e.target.value)} className="input" />
                    </Field>
                    <Field label="Type de contrat *" error={errors.contract_type}>
                        <select value={data.contract_type} onChange={(e) => setData('contract_type', e.target.value)} className="input">
                            {contractTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </Field>
                    <Field label="Expérience" error={errors.experience_level}>
                        <select value={data.experience_level} onChange={(e) => setData('experience_level', e.target.value)} className="input">
                            <option value="">Non précisé</option>
                            {experienceLevels.map((l) => <option key={l} value={l}>{l}</option>)}
                        </select>
                    </Field>
                    <Field label="Date limite de candidature" error={errors.deadline}>
                        <input type="date" value={data.deadline} onChange={(e) => setData('deadline', e.target.value)} className="input" />
                    </Field>
                </div>

                <Field label="Résumé du poste * (affiché dans la liste des offres)" error={errors.summary}>
                    <textarea value={data.summary} onChange={(e) => setData('summary', e.target.value)} rows={3} className="input" />
                </Field>

                <p className="rounded-lg bg-keynis-gray px-4 py-3 text-xs text-slate-600">
                    Pour les trois champs suivants, écrivez un élément par ligne : chaque ligne devient une puce sur le site.
                </p>

                <Field label="Missions" error={errors.missions}>
                    <textarea value={data.missions} onChange={(e) => setData('missions', e.target.value)} rows={6} className="input" />
                </Field>
                <Field label="Profil recherché" error={errors.profile}>
                    <textarea value={data.profile} onChange={(e) => setData('profile', e.target.value)} rows={6} className="input" />
                </Field>
                <Field label="Ce que nous offrons" error={errors.benefits}>
                    <textarea value={data.benefits} onChange={(e) => setData('benefits', e.target.value)} rows={4} className="input" />
                </Field>

                <label className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-keynis-navy">
                    <input
                        type="checkbox"
                        checked={data.is_published}
                        onChange={(e) => setData('is_published', e.target.checked)}
                        className="h-5 w-5 rounded border-slate-300 text-keynis-red focus:ring-keynis-red"
                    />
                    Publier l'offre sur le site
                </label>

                <button disabled={processing} className="rounded-full bg-keynis-red px-6 py-3 text-sm font-bold text-white hover:bg-keynis-red-dark disabled:opacity-50">
                    {isEdit ? 'Enregistrer les modifications' : "Créer l'offre"}
                </button>
            </form>
        </AdminLayout>
    );
}
