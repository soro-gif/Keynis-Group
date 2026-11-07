import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';
import PageHero from '@/Components/Site/PageHero';

const resourceTypes = [
    'Catalogues', 'Fiches techniques', 'Guides', 'Analyses marché',
    'Market Watch', 'Actualités', 'Publications', 'Documents commerciaux',
];

export default function Resources() {
    return (
        <SiteLayout
            title="Ressources"
            description="Retrouvez ici les catalogues, guides, fiches techniques et documents Keynis utiles à vos démarches de sourcing, négoce et logistique."
        >
            <PageHero
                image="warehouse-aisle"
                eyebrow="Ressources"
                title="Catalogues, guides et documents Keynis"
                description="Retrouvez ici les documents utiles à vos démarches de sourcing, négoce et logistique."
            />

            <section className="site-container py-20">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {resourceTypes.map((r) => (
                        <div key={r} className="rounded-xl border border-slate-200 p-6">
                            <span className="text-keynis-navy"><Icon name="document" className="h-7 w-7" /></span>
                            <p className="mt-3 text-lg font-semibold text-keynis-navy">{r}</p>
                            <p className="mt-1 text-sm text-slate-600">Bientôt disponible</p>
                        </div>
                    ))}
                </div>
            </section>
        </SiteLayout>
    );
}
