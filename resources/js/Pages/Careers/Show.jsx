import { Link } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';
import OfferMeta, { formatDate } from '@/Components/Careers/OfferMeta';
import JobApplicationForm from '@/Components/Careers/JobApplicationForm';

export default function CareerShow({ offer, others, experienceLevels }) {
    const facts = [
        ['briefcase', 'Contrat', offer.contract_type],
        ['pin', 'Lieu', offer.location],
        ['building', 'Pôle', offer.department],
        ['target', 'Expérience', offer.experience_level],
        ['clock', 'Date limite', formatDate(offer.deadline)],
        ['calendar', 'Publiée le', formatDate(offer.created_at)],
    ].filter(([, , value]) => Boolean(value));

    return (
        <SiteLayout title={`${offer.title} — Recrutement`} description={offer.summary}>
            <section className="bg-keynis-navy-dark">
                <div className="site-container py-12 lg:py-16">
                    <nav aria-label="Fil d'Ariane" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                        <Link href="/recrutement" className="hover:text-white">Recrutement</Link>
                        <span aria-hidden="true">/</span>
                        <Link href="/recrutement#offres" className="hover:text-white">Offres</Link>
                        <span aria-hidden="true">/</span>
                        <span className="truncate font-semibold text-white" aria-current="page">{offer.title}</span>
                    </nav>
                    {offer.department && <p className="eyebrow-dark">{offer.department}</p>}
                    <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{offer.title}</h1>
                    <OfferMeta offer={offer} className="mt-6 text-slate-200 [&_svg]:text-white" />
                </div>
            </section>

            <section className="site-container grid gap-10 py-12 lg:grid-cols-3 lg:py-16">
                <article className="space-y-10 lg:col-span-2">
                    <div>
                        <h2 className="text-xl font-bold text-keynis-navy">Le poste en bref</h2>
                        <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600">{offer.summary}</p>
                    </div>
                    <TextSection title="Vos missions" text={offer.missions} />
                    <TextSection title="Profil recherché" text={offer.profile} />
                    <TextSection title="Ce que nous offrons" text={offer.benefits} />

                    <div id="postuler" className="scroll-mt-24 rounded-2xl bg-keynis-gray p-6 sm:p-8">
                        <h2 className="text-2xl font-bold text-keynis-navy">Postuler à cette offre</h2>
                        {offer.is_open ? (
                            <>
                                <p className="mt-2 text-sm text-slate-600">Les champs marqués d'un <span className="text-keynis-red">*</span> sont obligatoires.</p>
                                <div className="mt-6">
                                    <JobApplicationForm offer={offer} experienceLevels={experienceLevels} />
                                </div>
                            </>
                        ) : (
                            <div className="mt-4 rounded-xl bg-white p-6">
                                <p className="font-semibold text-keynis-navy">Les candidatures pour cette offre sont closes.</p>
                                <p className="mt-1 text-sm text-slate-600">Vous pouvez nous adresser une candidature spontanée.</p>
                                <Link href="/recrutement#candidature-spontanee" className="btn-primary mt-4">Candidature spontanée</Link>
                            </div>
                        )}
                    </div>
                </article>

                <aside className="lg:sticky lg:top-24 lg:self-start">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">En résumé</h2>
                        <dl className="mt-4 space-y-4">
                            {facts.map(([icon, label, value]) => (
                                <div key={label} className="flex gap-3">
                                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-keynis-red/10 text-keynis-red">
                                        <Icon name={icon} className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
                                        <dd className="font-semibold text-keynis-navy">{value}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>
                        {offer.is_open && (
                            <a href="#postuler" className="btn-primary mt-6 w-full">Postuler</a>
                        )}
                    </div>

                    {others.length > 0 && (
                        <div className="mt-6">
                            <h2 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">Autres offres</h2>
                            <ul className="mt-3 space-y-3">
                                {others.map((o) => (
                                    <li key={o.id}>
                                        <Link
                                            href={`/recrutement/${o.slug}`}
                                            className="block rounded-xl border border-slate-200 p-4 transition-colors hover:border-keynis-red/40 hover:bg-keynis-gray"
                                        >
                                            <p className="font-bold text-keynis-navy">{o.title}</p>
                                            <p className="mt-1 text-sm text-slate-500">{o.contract_type} · {o.location}</p>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </aside>
            </section>
        </SiteLayout>
    );
}

/** Une ligne par puce : les tirets ou puces saisis dans l'admin sont retirés. */
function TextSection({ title, text }) {
    if (!text) return null;
    const lines = text.split('\n').map((l) => l.replace(/^\s*[-•*]\s*/, '').trim()).filter(Boolean);

    return (
        <div>
            <h2 className="text-xl font-bold text-keynis-navy">{title}</h2>
            {lines.length > 1 ? (
                <ul className="mt-4 space-y-2.5">
                    {lines.map((line, i) => (
                        <li key={i} className="flex gap-3 text-slate-600">
                            <Icon name="check" className="mt-1 h-4 w-4 flex-shrink-0 text-keynis-red" />
                            <span className="leading-relaxed">{line}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-3 leading-relaxed text-slate-600">{lines[0]}</p>
            )}
        </div>
    );
}
