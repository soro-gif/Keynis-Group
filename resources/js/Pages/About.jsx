import SiteLayout from '@/Layouts/SiteLayout';
import Reveal from '@/Components/Motion/Reveal';
import Icon from '@/Components/Site/Icon';
import PageHero from '@/Components/Site/PageHero';
import Photo from '@/Components/Site/Photo';

const values = ['Fiabilité', 'Performance', 'Professionnalisme', 'Réactivité', 'Transparence', 'Excellence'];

const capabilities = [
    { title: 'Identifier', desc: 'les produits, fournisseurs, producteurs, stocks, actifs et opportunités.' },
    { title: 'Connecter', desc: 'les acheteurs, fournisseurs, producteurs et opérateurs.' },
    { title: 'Organiser', desc: 'les approvisionnements, transports, importations, exportations et distributions.' },
    { title: 'Suivre', desc: 'les marchés, demandes, offres et opportunités commerciales.' },
];

export default function About() {
    return (
        <SiteLayout
            title="À propos"
            description="Keynis Trading & Logistics Group connecte rapidement l'offre disponible aux besoins du marché : sourcing, négoce, logistique et distribution en Côte d'Ivoire."
        >
            <PageHero
                image="abidjan"
                eyebrow="À propos"
                title="Un intermédiaire commercial et logistique au service des marchés"
                description="Keynis Trading & Logistics Group connecte rapidement l'offre disponible aux besoins du marché."
            />

            <section className="site-container py-20">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <Reveal>
                        <p className="eyebrow mb-3">Qui sommes-nous ?</p>
                        <h2 className="section-title">Identifier, approvisionner, organiser</h2>
                        <p className="mt-4 text-lg text-slate-600">
                            Keynis Trading &amp; Logistics Group est une entreprise orientée vers le négoce, le sourcing, les
                            commodities, la logistique, la mobilisation d'actifs et la distribution multicanale. Notre
                            positionnement repose sur une logique simple : identifier les opportunités, approvisionner les
                            marchés et organiser les flux.
                        </p>
                    </Reveal>
                    <Reveal index={1} className="overflow-hidden rounded-2xl">
                        <Photo
                            name="handshake"
                            alt="Poignée de main entre deux partenaires d'affaires"
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="aspect-[4/3] w-full object-cover"
                        />
                    </Reveal>
                </div>

                <div className="mt-16 grid gap-6 md:grid-cols-2">
                    <Reveal className="rounded-2xl bg-keynis-gray p-8">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-keynis-navy text-white">
                            <Icon name="eye" />
                        </span>
                        <h3 className="mt-5 text-2xl font-bold text-keynis-navy">Notre vision</h3>
                        <p className="mt-2 text-slate-600">
                            Devenir la plateforme de référence connectant acheteurs, fournisseurs, producteurs et
                            opérateurs logistiques en Afrique et à l'international.
                        </p>
                    </Reveal>
                    <Reveal index={1} className="rounded-2xl bg-keynis-gray p-8">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-keynis-navy text-white">
                            <Icon name="target" />
                        </span>
                        <h3 className="mt-5 text-2xl font-bold text-keynis-navy">Notre mission</h3>
                        <p className="mt-2 text-slate-600">
                            Faciliter le sourcing, le négoce et la logistique en mettant en relation rapidement les
                            besoins des acheteurs et les capacités disponibles sur le marché.
                        </p>
                    </Reveal>
                </div>

                <h3 className="mt-16 text-2xl font-bold text-keynis-navy">Nos valeurs</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {values.map((v) => (
                        <li key={v} className="flex items-center gap-3 border-t border-slate-200 pt-3 font-semibold text-keynis-navy">
                            <Icon name="check" className="h-5 w-5 text-keynis-red" />
                            {v}
                        </li>
                    ))}
                </ul>
            </section>

            <section className="bg-keynis-navy-dark py-20">
                <div className="site-container">
                    <h2 className="text-3xl font-bold text-white sm:text-4xl">Quatre capacités essentielles</h2>
                    <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {capabilities.map((c, i) => (
                            <Reveal key={c.title} index={i} className="border-t-2 border-keynis-red pt-5">
                                <h3 className="text-2xl font-bold text-white">{c.title}</h3>
                                <p className="mt-2 text-slate-300">{c.desc}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
