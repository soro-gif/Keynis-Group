import { useState } from 'react';
import { Link } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import PageHero from '@/Components/Site/PageHero';
import Icon from '@/Components/Site/Icon';
import Reveal from '@/Components/Motion/Reveal';
import OfferMeta from '@/Components/Careers/OfferMeta';
import JobApplicationForm from '@/Components/Careers/JobApplicationForm';

const reasons = [
    ['globe', 'Une ouverture internationale', 'Sourcing, négoce et logistique entre la Côte d’Ivoire, la sous-région et l’international.'],
    ['network', 'Des métiers variés', 'Trading, commodities, supply chain, location d’actifs, distribution : un groupe, plusieurs expertises.'],
    ['target', 'De vraies responsabilités', 'Une structure à taille humaine où chacun contribue directement aux opérations.'],
    ['users', 'Une équipe qui fait grandir', 'Accompagnement, montée en compétences et culture de l’exigence partagée.'],
];

const process = [
    ['document', 'Candidature', 'Vous postulez en ligne à une offre ou spontanément.'],
    ['eye', 'Étude du dossier', 'Notre équipe RH analyse votre profil sous 15 jours ouvrés.'],
    ['users', 'Entretiens', 'Échange avec les RH puis avec le responsable du pôle concerné.'],
    ['check', 'Intégration', 'Un parcours d’accueil pour prendre vos marques rapidement.'],
];

export default function CareersIndex({ offers, experienceLevels }) {
    const contractTypes = [...new Set(offers.map((o) => o.contract_type))];
    const [contract, setContract] = useState('');
    const visible = contract ? offers.filter((o) => o.contract_type === contract) : offers;

    return (
        <SiteLayout
            title="Recrutement"
            description="Rejoignez Keynis Trading & Logistics Group : offres d'emploi, stages et candidatures spontanées en trading, logistique et distribution."
        >
            <PageHero
                image="meeting"
                eyebrow="Recrutement"
                title="Construisez avec nous les flux de demain"
                description="Keynis recrute des talents engagés en trading, logistique, commodities et distribution. Découvrez nos offres ou proposez-nous votre candidature."
            />

            <section className="site-container py-16 lg:py-20">
                <p className="eyebrow">Pourquoi Keynis</p>
                <h2 className="section-title mt-3 max-w-2xl">Un groupe en croissance, des parcours à construire</h2>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {reasons.map(([icon, title, text], i) => (
                        <Reveal key={title} index={i} className="rounded-2xl border border-slate-200 bg-white p-6">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-keynis-red/10 text-keynis-red">
                                <Icon name={icon} />
                            </span>
                            <h3 className="mt-4 font-bold text-keynis-navy">{title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section id="offres" className="scroll-mt-24 bg-keynis-gray py-16 lg:py-20">
                <div className="site-container">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="eyebrow">Offres d'emploi</p>
                            <h2 className="section-title mt-3">Postes ouverts</h2>
                        </div>
                        <p className="text-sm font-semibold text-slate-500">
                            {offers.length} {offers.length > 1 ? 'offres' : 'offre'}
                        </p>
                    </div>

                    {contractTypes.length > 1 && (
                        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrer par type de contrat">
                            {['', ...contractTypes].map((type) => (
                                <button
                                    key={type || 'all'}
                                    type="button"
                                    aria-pressed={contract === type}
                                    onClick={() => setContract(type)}
                                    className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${contract === type ? 'bg-keynis-navy text-white' : 'bg-white text-slate-600 hover:text-keynis-navy'}`}
                                >
                                    {type || 'Tous les contrats'}
                                </button>
                            ))}
                        </div>
                    )}

                    {visible.length > 0 ? (
                        <ul className="mt-8 space-y-4">
                            {visible.map((offer, i) => (
                                <Reveal as="li" key={offer.id} index={i}>
                                    <Link
                                        href={`/recrutement/${offer.slug}`}
                                        className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:border-keynis-red/40 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="min-w-0">
                                            {offer.department && (
                                                <p className="text-xs font-bold uppercase tracking-wide text-keynis-red-dark">{offer.department}</p>
                                            )}
                                            <h3 className="mt-1 text-xl font-bold text-keynis-navy group-hover:text-keynis-red-dark">{offer.title}</h3>
                                            <p className="mt-2 line-clamp-2 max-w-3xl text-sm text-slate-600">{offer.summary}</p>
                                            <OfferMeta offer={offer} className="mt-4" />
                                        </div>
                                        <span className="btn-outline flex-shrink-0 self-start sm:self-center">
                                            Voir l'offre
                                            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                                        </span>
                                    </Link>
                                </Reveal>
                            ))}
                        </ul>
                    ) : (
                        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                            <Icon name="briefcase" className="mx-auto h-10 w-10 text-slate-400" />
                            <p className="mt-4 text-lg font-bold text-keynis-navy">Aucune offre ouverte pour le moment</p>
                            <p className="mx-auto mt-2 max-w-md text-slate-600">
                                Nous recevons volontiers les candidatures spontanées : déposez votre CV ci-dessous, nous vous recontacterons dès qu'un poste correspondra à votre profil.
                            </p>
                            <a href="#candidature-spontanee" className="btn-primary mt-6">Candidature spontanée</a>
                        </div>
                    )}
                </div>
            </section>

            <section className="site-container py-16 lg:py-20">
                <p className="eyebrow">Processus</p>
                <h2 className="section-title mt-3">Comment se déroule un recrutement</h2>
                <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {process.map(([icon, title, text], i) => (
                        <li key={title} className="relative rounded-2xl bg-keynis-navy p-6 text-white">
                            <span className="absolute right-5 top-4 text-4xl font-bold text-white/10" aria-hidden="true">0{i + 1}</span>
                            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-keynis-red">
                                <Icon name={icon} className="h-5 w-5" />
                            </span>
                            <h3 className="mt-4 font-bold">{title}</h3>
                            <p className="mt-2 text-sm text-slate-300">{text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section id="candidature-spontanee" className="scroll-mt-24 border-t border-slate-200 bg-keynis-gray py-16 lg:py-20">
                <div className="site-container grid gap-10 lg:grid-cols-3">
                    <div>
                        <p className="eyebrow">Candidature spontanée</p>
                        <h2 className="section-title mt-3">Votre profil nous intéresse</h2>
                        <p className="mt-4 text-slate-600">
                            Aucune offre ne correspond exactement à votre parcours ? Envoyez-nous votre CV : il sera étudié et conservé
                            pour nos prochains recrutements.
                        </p>
                        <p className="mt-6 text-sm text-slate-500">
                            Une question ? Écrivez à{' '}
                            <a href="mailto:recrutement@keynisgroup.ci" className="font-semibold text-keynis-navy underline underline-offset-4">
                                recrutement@keynisgroup.ci
                            </a>
                        </p>
                    </div>
                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 lg:col-span-2">
                        <JobApplicationForm experienceLevels={experienceLevels} />
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
