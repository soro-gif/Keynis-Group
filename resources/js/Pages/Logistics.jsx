import { Link } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Reveal from '@/Components/Motion/Reveal';
import Icon from '@/Components/Site/Icon';
import PageHero from '@/Components/Site/PageHero';
import Photo from '@/Components/Site/Photo';

const blocks = [
    { title: 'Transport', image: 'truck', items: ['Routier', 'Maritime', 'Aérien', 'Groupage'] },
    { title: 'Transit', image: 'port-aerial', items: ['Transit', 'Douane', 'Dédouanement', 'Gestion documentaire'] },
    { title: 'Stockage', image: 'warehouse-aisle', items: ['Entrepôts', 'Dépôts', 'Chambres froides', 'Stockage temporaire'] },
    { title: 'Supply Chain', image: 'warehouse', items: ['Approvisionnement', 'Manutention', 'Acheminement', 'Livraison', 'Distribution'] },
];

export default function Logistics() {
    return (
        <SiteLayout
            title="Logistics & Supply Chain"
            description="Keynis mobilise son réseau de partenaires logistiques pour organiser vos flux de bout en bout : transport routier, maritime, aérien, transit, dédouanement et stockage."
        >
            <PageHero
                image="cargo-ship"
                eyebrow="Logistics & Supply Chain"
                title="Transport, transit, stockage et supply chain"
                description="Keynis mobilise son réseau de partenaires logistiques pour organiser vos flux de bout en bout."
            />

            <section className="site-container py-20">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {blocks.map((b, i) => (
                        <Reveal key={b.title} index={i} className="overflow-hidden rounded-2xl border border-slate-200">
                            <Photo
                                name={b.image}
                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                className="aspect-[4/3] w-full object-cover"
                            />
                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-keynis-navy">{b.title}</h3>
                                <ul className="mt-3 space-y-2 text-slate-600">
                                    {b.items.map((item) => (
                                        <li key={item} className="flex items-center gap-2">
                                            <Icon name="check" className="h-4 w-4 flex-shrink-0 text-keynis-red" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <div className="mt-12">
                    <Link href="/rfq?type=demande_logistique" className="btn-primary">
                        Demander une solution logistique
                    </Link>
                </div>
            </section>
        </SiteLayout>
    );
}
