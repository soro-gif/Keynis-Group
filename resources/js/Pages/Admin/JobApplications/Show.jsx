import { Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import StatusSelect from '@/Components/Admin/StatusSelect';
import DeleteButton from '@/Components/Admin/DeleteButton';
import { applicationStatusOptions } from '@/Pages/Admin/JobApplications/Index';

function Row({ label, value }) {
    if (!value) return null;
    return (
        <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</dt>
            <dd className="mt-0.5 text-sm text-keynis-navy">{value}</dd>
        </div>
    );
}

export default function AdminJobApplicationShow({ application }) {
    const base = `/admin/recrutement/candidatures/${application.id}`;

    return (
        <AdminLayout title={application.name}>
            <Link href="/admin/recrutement/candidatures" className="text-sm font-semibold text-keynis-red hover:underline">← Toutes les candidatures</Link>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-keynis-red">
                        {application.job_offer ? 'Candidature à une offre' : 'Candidature spontanée'}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-keynis-navy">{application.name}</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        {application.job_offer ? (
                            <a href={`/recrutement/${application.job_offer.slug}`} target="_blank" rel="noopener noreferrer" className="hover:text-keynis-red">
                                {application.job_offer.title}
                            </a>
                        ) : application.position}
                        {' · reçue le '}{new Date(application.created_at).toLocaleString('fr-FR')}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <StatusSelect status={application.status} options={applicationStatusOptions} patchUrl={base} />
                    <DeleteButton
                        url={base}
                        confirmMessage="Supprimer cette candidature et ses fichiers ? Cette action est irréversible."
                        className="rounded-full border border-red-200 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
                    />
                </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h3 className="mb-4 font-bold text-keynis-navy">Coordonnées</h3>
                    <dl className="space-y-3">
                        <Row label="E-mail" value={<a href={`mailto:${application.email}`} className="hover:text-keynis-red">{application.email}</a>} />
                        <Row label="Téléphone" value={<a href={`tel:${application.phone}`} className="hover:text-keynis-red">{application.phone}</a>} />
                        <Row label="Ville" value={application.city} />
                        <Row label="Expérience" value={application.experience_level} />
                        <Row
                            label="LinkedIn"
                            value={application.linkedin && (
                                <a href={application.linkedin} target="_blank" rel="noopener noreferrer" className="break-all hover:text-keynis-red">{application.linkedin}</a>
                            )}
                        />
                    </dl>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h3 className="mb-4 font-bold text-keynis-navy">Documents</h3>
                    <div className="flex flex-wrap gap-3">
                        <a href={`${base}/fichier/cv`} className="rounded-full bg-keynis-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-keynis-navy-light">
                            Télécharger le CV
                        </a>
                        {application.cover_letter && (
                            <a href={`${base}/fichier/lettre`} className="rounded-full border border-keynis-navy px-5 py-2.5 text-sm font-bold text-keynis-navy hover:bg-keynis-gray">
                                Lettre de motivation
                            </a>
                        )}
                    </div>
                </div>

                {application.message && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
                        <h3 className="mb-2 font-bold text-keynis-navy">Message</h3>
                        <p className="whitespace-pre-line text-sm text-slate-600">{application.message}</p>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
