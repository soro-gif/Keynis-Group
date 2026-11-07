import { Link } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Reveal from '@/Components/Motion/Reveal';
import Icon from '@/Components/Site/Icon';
import PageHero from '@/Components/Site/PageHero';
import Photo from '@/Components/Site/Photo';

const channels = [
    { title: 'B2B', desc: 'Distribution directe aux entreprises, industriels et distributeurs.', icon: 'briefcase' },
    { title: 'Distribution professionnelle', desc: 'Réseau de partenaires et revendeurs qualifiés.', icon: 'network' },
    { title: 'Distribution digitale', desc: 'Catalogue en ligne et mise en relation via la plateforme Keynis.', icon: 'device' },
    { title: 'Distribution physique', desc: 'Livraison coordonnée via notre réseau logistique.', icon: 'truck' },
];

export default function Distribution() {
    return (
        <SiteLayout
            title="Distribution multicanale"
            description="Keynis combine circuits physiques et digitaux pour connecter l'offre à la demande : distribution B2B, professionnelle et digitale en Côte d'Ivoire."
        >
            <PageHero
                image="truck"
                eyebrow="Distribution"
                title="Une distribution multicanale, professionnelle et digitale"
                description="Keynis combine circuits physiques et digitaux pour connecter l'offre à la demande sur l'ensemble de ses marchés."
            />

            <section className="site-container py-20">
                <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
                    <Reveal className="overflow-hidden rounded-2xl">
                        <Photo
                            name="parcel"
                            alt="Remise d'un colis à un client"
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
                        />
                    </Reveal>
                    <div>
                        <p className="eyebrow mb-3">Nos canaux</p>
                        <h2 className="section-title">Quatre canaux pour atteindre vos marchés</h2>
                        <div className="mt-8 grid gap-6 sm:grid-cols-2">
                            {channels.map((c, i) => (
                                <Reveal key={c.title} index={i}>
                                    <span className="text-keynis-red"><Icon name={c.icon} className="h-7 w-7" /></span>
                                    <h3 className="mt-3 text-xl font-bold text-keynis-navy">{c.title}</h3>
                                    <p className="mt-1 text-slate-600">{c.desc}</p>
                                </Reveal>
                            ))}
                        </div>
                        <Link href="/partenaires" className="btn-primary mt-10">Devenir partenaire</Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
