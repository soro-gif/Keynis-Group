import { Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import DeleteButton from '@/Components/Admin/DeleteButton';
import { EyeIcon, PencilIcon, TrashIcon } from '@/Components/Admin/ActionIcons';
import Pagination from '@/Components/Pagination';
import { formatDate } from '@/Components/Careers/OfferMeta';

function statusBadge(offer) {
    if (!offer.is_published) return ['Brouillon', 'bg-slate-100 text-slate-600'];
    if (!offer.is_open) return ['Clôturée', 'bg-amber-100 text-amber-800'];
    return ['En ligne', 'bg-green-100 text-green-700'];
}

export default function AdminJobOffersIndex({ offers }) {
    return (
        <AdminLayout title="Offres d'emploi">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <Link href="/admin/recrutement/candidatures" className="text-sm font-semibold text-keynis-navy hover:text-keynis-red">
                    Voir toutes les candidatures →
                </Link>
                <Link href="/admin/recrutement/offres/create" className="rounded-full bg-keynis-red px-5 py-2.5 text-sm font-bold text-white hover:bg-keynis-red-dark">
                    + Nouvelle offre
                </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="text-xs uppercase text-slate-400">
                            <tr>
                                <th className="px-5 py-3">Intitulé</th>
                                <th className="px-5 py-3">Contrat</th>
                                <th className="px-5 py-3">Lieu</th>
                                <th className="px-5 py-3">Date limite</th>
                                <th className="px-5 py-3">Candidatures</th>
                                <th className="px-5 py-3">Statut</th>
                                <th className="px-5 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {offers.data.map((o) => {
                                const [label, badgeClass] = statusBadge(o);
                                return (
                                    <tr key={o.id} className="hover:bg-slate-50">
                                        <td className="px-5 py-3">
                                            <p className="font-semibold text-keynis-navy">{o.title}</p>
                                            {o.department && <p className="text-xs text-slate-500">{o.department}</p>}
                                        </td>
                                        <td className="px-5 py-3 text-slate-600">{o.contract_type}</td>
                                        <td className="px-5 py-3 text-slate-600">{o.location}</td>
                                        <td className="px-5 py-3 text-slate-600">{formatDate(o.deadline) ?? '—'}</td>
                                        <td className="px-5 py-3">
                                            <Link
                                                href={`/admin/recrutement/candidatures?offer=${o.id}`}
                                                className="font-semibold text-keynis-navy hover:text-keynis-red"
                                            >
                                                {o.applications_count}
                                            </Link>
                                        </td>
                                        <td className="px-5 py-3">
                                            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${badgeClass}`}>{label}</span>
                                        </td>
                                        <td className="px-5 py-3">
                                            <div className="flex items-center gap-1">
                                                {o.is_published && (
                                                    <a href={`/recrutement/${o.slug}`} target="_blank" rel="noopener noreferrer" title="Voir sur le site" className="rounded-full p-2 text-keynis-navy hover:bg-keynis-gray">
                                                        <EyeIcon className="h-4 w-4" />
                                                    </a>
                                                )}
                                                <Link href={`/admin/recrutement/offres/${o.id}/edit`} title="Modifier" className="rounded-full p-2 text-keynis-navy hover:bg-keynis-gray">
                                                    <PencilIcon className="h-4 w-4" />
                                                </Link>
                                                <DeleteButton
                                                    url={`/admin/recrutement/offres/${o.id}`}
                                                    confirmMessage={`Supprimer l'offre "${o.title}" ? Les candidatures reçues seront conservées.`}
                                                    title="Supprimer"
                                                    label={<TrashIcon className="h-4 w-4" />}
                                                    className="rounded-full p-2 text-red-600 hover:bg-red-50"
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {offers.data.length === 0 && (
                                <tr><td colSpan={7} className="px-5 py-6 text-center text-slate-400">Aucune offre pour le moment.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Pagination links={offers.links} />
        </AdminLayout>
    );
}
