import { Link } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Reveal from '@/Components/Motion/Reveal';
import Icon from '@/Components/Site/Icon';
import PageHero from '@/Components/Site/PageHero';
import Photo from '@/Components/Site/Photo';

const categories = [
    'Matériaux', 'Équipements', 'Machines', 'Outillages', 'Consommables',
    'Produits professionnels', 'Produits industriels', 'Produits agricoles', 'Produits spécifiques',
];

const services = [
    'Achat-revente', 'Sourcing', 'Approvisionnement', 'Négoce B2B',
    'Importation', 'Exportation', 'Trading', 'Stockage', 'Commercialisation',
];

export default function Trading() {
    return (
        <SiteLayout
            title="Trading & Négoce"
            description="Keynis identifie et mobilise les produits adaptés aux besoins des acheteurs, en Côte d'Ivoire comme à l'international : achat-revente, sourcing, importation, exportation."
        >
            <PageHero
                image="containers"
                eyebrow="Trading & Négoce"
                title="Sourcing, négoce et commercialisation B2B"
                description="Keynis identifie et mobilise les produits adaptés aux besoins des acheteurs, en Côte d'Ivoire comme à l'international."
            />

            <section className="site-container py-20">
                <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                    <Reveal className="overflow-hidden rounded-2xl">
                        <Photo
                            name="cargo-ship"
                            alt="Porte-conteneurs à quai sous les grues d'un terminal"
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="aspect-[4/3] w-full object-cover"
                        />
                    </Reveal>
                    <Reveal index={1}>
                        <p className="eyebrow mb-3">Services</p>
                        <h2 className="section-title">Du besoin à la commercialisation</h2>
                        <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                            {services.map((s) => (
                                <li key={s} className="flex items-center gap-2 font-semibold text-keynis-navy">
                                    <Icon name="check" className="h-5 w-5 flex-shrink-0 text-keynis-red" />
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>

            <section className="bg-keynis-gray py-20">
                <div className="site-container">
                    <p className="eyebrow mb-3">Catégories</p>
                    <h2 className="section-title">Ce que nous mobilisons</h2>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.map((c) => (
                            <li key={c} className="rounded-xl bg-white px-5 py-4 font-semibold text-keynis-navy">{c}</li>
                        ))}
                    </ul>

                    <div className="mt-12 flex flex-wrap gap-3">
                        <Link href="/rfq?type=demande_produit" className="btn-primary">Demander un produit</Link>
                        <Link href="/rfq?type=demande_sourcing" className="btn-navy">Demander un sourcing</Link>
                        <Link href="/produits" className="btn-outline">Voir le catalogue</Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
