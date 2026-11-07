import { Link, router } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import PageHero from '@/Components/Site/PageHero';
import Photo from '@/Components/Site/Photo';
import Reveal from '@/Components/Motion/Reveal';
import MediaPlaceholder from '@/Components/Site/MediaPlaceholder';
import { firstImage } from '@/utils/media';

const filieres = [
    { name: 'Cacao', image: 'cocoa-beans', alt: 'Fèves de cacao' },
    { name: 'Café', image: 'coffee', alt: 'Grains de café torréfiés' },
    { name: 'Anacarde', image: 'cashew', alt: "Pomme de cajou sur l'anacardier" },
    { name: 'Céréales', image: 'grains', alt: 'Grains de céréales' },
];

export default function Commodities({ commodities, filters }) {
    function handleSearch(e) {
        e.preventDefault();
        router.get('/commodities', { search: e.target.search.value }, { preserveState: true });
    }

    return (
        <SiteLayout
            title="Commodities & Agribusiness"
            description="Keynis connecte producteurs, coopératives et transformateurs aux marchés internationaux : cacao, café, anacarde, céréales et produits agricoles."
        >
            <PageHero
                image="cocoa-pods"
                eyebrow="Commodities & Agribusiness"
                title="Cacao, café, anacarde et produits agricoles"
                description="Keynis connecte producteurs, coopératives et transformateurs aux marchés internationaux."
            />

            <section className="bg-keynis-gray py-20">
                <div className="site-container">
                    <p className="eyebrow mb-3">Nos filières</p>
                    <h2 className="section-title">Du champ aux marchés internationaux</h2>
                    <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
                        {filieres.map((f, i) => (
                            <Reveal key={f.name} index={i} className="overflow-hidden rounded-2xl bg-white">
                                <Photo
                                    name={f.image}
                                    alt={f.alt}
                                    sizes="(min-width: 1024px) 25vw, 50vw"
                                    className="aspect-[4/3] w-full object-cover"
                                />
                                <h3 className="px-5 py-4 text-xl font-bold text-keynis-navy">{f.name}</h3>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="site-container py-20">
                <form onSubmit={handleSearch} className="mb-8 flex max-w-md gap-2">
                    <input
                        name="search"
                        aria-label="Rechercher une commodity"
                        defaultValue={filters?.search || ''}
                        placeholder="Rechercher une commodity..."
                        className="w-full rounded-lg border-slate-300 focus:border-keynis-navy focus:ring-keynis-navy"
                    />
                    <button className="btn-navy rounded-lg">Rechercher</button>
                </form>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {commodities.data.map((item, i) => (
                        <Reveal key={item.id} index={i} className="overflow-hidden rounded-2xl border border-slate-200">
                            <div className="aspect-[4/3] w-full bg-keynis-gray">
                                {firstImage(item.images) ? (
                                    <img src={firstImage(item.images)} alt={item.name} className="h-full w-full object-cover" />
                                ) : (
                                    <MediaPlaceholder />
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-keynis-navy">{item.name}</h3>
                                {item.origin && <p className="mt-1 text-sm text-slate-500">Origine : {item.origin}</p>}
                                {item.description && <p className="mt-2 text-sm text-slate-600 line-clamp-3">{item.description}</p>}
                                <Link
                                    href={`/rfq?type=demande_commodity&subject=${encodeURIComponent(item.name)}`}
                                    className="mt-4 inline-block text-sm font-bold text-keynis-red hover:underline"
                                >
                                    Demander cette commodity →
                                </Link>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {commodities.data.length === 0 && (
                    <p className="text-slate-500">Aucune commodity trouvée pour le moment.</p>
                )}
            </section>
        </SiteLayout>
    );
}
