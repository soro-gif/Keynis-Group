import { Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import StatusSelect from '@/Components/Admin/StatusSelect';
import DeleteButton from '@/Components/Admin/DeleteButton';
import { EyeIcon, TrashIcon } from '@/Components/Admin/ActionIcons';
import Pagination from '@/Components/Pagination';

export const applicationStatusOptions = [
    ['nouveau', 'Nouvelle'],
    ['en_etude', "À l'étude"],
    ['entretien', 'Entretien'],
    ['retenu', 'Retenue'],
    ['non_retenu', 'Non retenue'],
];

export default function AdminJobApplicationsIndex({ applications, offers, filters }) {
    function updateFilter(key, value) {
        router.get('/admin/recrutement/candidatures', { ...filters, [key]: value || undefined }, { preserveState: true });
    }

    return (
        <AdminLayout title="Candidatures">
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <select value={filters?.offer || ''} onChange={(e) => updateFilter('offer', e.target.value)} className="input w-auto">
                    <option value="">Toutes les offres</option>
                    <option value="spontanee">Candidatures spontanées</option>
                    {offers.map((o) => <option key={o.id} value={o.id}>{o.title}</option>)}
                </select>
                <select value={filters?.status || ''} onChange={(e) => updateFilter('status', e.target.value)} className="input w-auto">
                    <option value="">Tous les statuts</option>
                    {applicationStatusOptions.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="text-xs uppercase text-slate-400">
                            <tr>
                                <th className="px-5 py-3">Candidat</th>
                                <th className="px-5 py-3">Poste</th>
                                <th className="px-5 py-3">Contact</th>
                                <th className="px-5 py-3">Reçue le</th>
                                <th className="px-5 py-3">Statut</th>
                                <th className="px-5 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {applications.data.map((a) => (
                                <tr key={a.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3">
                                        <Link href={`/admin/recrutement/candidatures/${a.id}`} className="font-semibold text-keynis-navy hover:text-keynis-red">
                                            {a.name}
                                        </Link>
                                        {a.experience_level && <p className="text-xs text-slate-500">{a.experience_level}</p>}
                                    </td>
                                    <td className="px-5 py-3 text-slate-600">
                                        {a.job_offer ? a.job_offer.title : (
                                            <span><span className="rounded bg-keynis-gray px-1.5 py-0.5 text-xs font-semibold">Spontanée</span> {a.position}</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-3 text-slate-600">{a.email}<br />{a.phone}</td>
                                    <td className="px-5 py-3 text-slate-600">{new Date(a.created_at).toLocaleDateString('fr-FR')}</td>
                                    <td className="px-5 py-3">
                                        <StatusSelect status={a.status} options={applicationStatusOptions} patchUrl={`/admin/recrutement/candidatures/${a.id}`} />
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="flex items-center gap-1">
                                            <Link href={`/admin/recrutement/candidatures/${a.id}`} title="Voir plus" className="rounded-full p-2 text-keynis-navy hover:bg-keynis-gray">
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                            <a href={`/admin/recrutement/candidatures/${a.id}/fichier/cv`} title="Télécharger le CV" className="rounded-full px-2 py-1 text-xs font-bold text-keynis-navy hover:bg-keynis-gray">
                                                CV
                                            </a>
                                            <DeleteButton
                                                url={`/admin/recrutement/candidatures/${a.id}`}
                                                confirmMessage={`Supprimer la candidature de "${a.name}" et ses fichiers ?`}
                                                title="Supprimer"
                                                label={<TrashIcon className="h-4 w-4" />}
                                                className="rounded-full p-2 text-red-600 hover:bg-red-50"
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {applications.data.length === 0 && (
                                <tr><td colSpan={6} className="px-5 py-6 text-center text-slate-400">Aucune candidature pour ces critères.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Pagination links={applications.links} />
        </AdminLayout>
    );
}
