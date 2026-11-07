import { Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Reveal from '@/Components/Motion/Reveal';
import Icon from '@/Components/Site/Icon';
import MediaPlaceholder from '@/Components/Site/MediaPlaceholder';
import Photo from '@/Components/Site/Photo';
import { firstImage } from '@/utils/media';

const heroServices = [
    { label: 'Sourcing', href: '/trading' },
    { label: 'Négoce', href: '/trading' },
    { label: 'Commodities', href: '/commodities' },
    { label: 'Logistics', href: '/logistics' },
    { label: 'Distribution', href: '/distribution' },
];

const paths = [
    { q: 'Vous recherchez un produit ?', a: 'Keynis identifie et mobilise les fournisseurs adaptés.', cta: 'Demander un produit', href: '/rfq?type=demande_produit', icon: 'search' },
    { q: 'Vous disposez d’un produit ou d’un stock ?', a: 'Keynis peut identifier des opportunités de commercialisation.', cta: 'Proposer un produit', href: '/rfq?type=offre_produit', icon: 'box' },
    { q: 'Vous recherchez un transport ou un actif ?', a: 'Keynis mobilise son réseau de partenaires.', cta: 'Trouver une solution logistique', href: '/rfq?type=demande_logistique', icon: 'truck' },
];

const activities = [
    { title: 'Trading & Négoce', desc: 'Achat-revente, sourcing, importation et exportation de produits professionnels.', href: '/trading', image: 'containers', span: 'lg:col-span-2' },
    { title: 'Commodities', desc: 'Cacao, café, anacarde, céréales et produits agricoles transformés.', href: '/commodities', image: 'cocoa-pods' },
    { title: 'Agribusiness', desc: 'Connexion producteurs, coopératives et transformateurs aux marchés.', href: '/commodities', image: 'crops' },
    { title: 'Logistique', desc: 'Transport routier, maritime, aérien, transit et dédouanement.', href: '/logistics', image: 'cargo-ship' },
    { title: 'Supply Chain', desc: 'Approvisionnement, manutention, acheminement et livraison.', href: '/logistics', image: 'warehouse' },
    { title: "Location d'actifs", desc: 'Véhicules, engins BTP, machines agricoles et infrastructures.', href: '/actifs', image: 'excavator' },
    { title: 'Distribution', desc: 'Circuits B2B, distribution professionnelle et digitale.', href: '/distribution', image: 'truck' },
];

const steps = [
    { n: '1', title: 'Besoin', desc: 'Le client soumet sa demande.' },
    { n: '2', title: 'Analyse', desc: 'Keynis analyse les spécifications et le marché.' },
    { n: '3', title: 'Sourcing', desc: 'Recherche de fournisseurs, producteurs ou capacités.' },
    { n: '4', title: 'Négociation', desc: 'Analyse des conditions techniques et commerciales.' },
    { n: '5', title: 'Mobilisation', desc: 'Organisation des produits, stocks ou actifs.' },
    { n: '6', title: 'Livraison', desc: 'Coordination logistique et distribution.' },
];

export default function Home({ categories = [], featuredProducts = [], latestArticles = [] }) {
    return (
        <SiteLayout
            title="Sourcing, Négoce, Commodities, Logistics & Distribution"
            description="Keynis Trading & Logistics Group identifie les opportunités, approvisionne les marchés et organise les flux : trading, commodities, logistique, location d'actifs et distribution en Côte d'Ivoire."
        >
            {/* Hero */}
            <section className="relative isolate overflow-hidden bg-keynis-navy-dark">
                <Photo
                    name="port-aerial"
                    priority
                    alt="Vue aérienne d'un terminal à conteneurs"
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-keynis-navy-dark/95 via-keynis-navy-dark/80 to-keynis-navy-dark/70 lg:to-keynis-navy-dark/30" />

                <div className="site-container flex min-h-[min(82vh,760px)] flex-col justify-center py-20">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="eyebrow-dark mb-5"
                    >
                        Keynis Trading &amp; Logistics Group
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.08 }}
                        className="max-w-5xl text-[2.6rem] font-bold leading-[1.05] text-white [text-wrap:wrap] sm:text-6xl lg:text-7xl"
                    >
                        Identifier les opportunités.<br />Approvisionner les marchés.<br />Organiser les flux.
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-10 flex flex-wrap gap-3"
                    >
                        <Link href="/rfq?type=demande_produit" className="btn-primary">Demander un produit</Link>
                        <Link href="/rfq?type=offre_produit" className="btn-light">Proposer un produit</Link>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white"
                    >
                        <Link href="/actifs" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">Rechercher un produit</Link>
                        <Link href="/rfq?type=demande_logistique" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">Solution logistique</Link>
                    </motion.div>
                </div>

                <nav aria-label="Nos métiers" className="border-t border-white/15 bg-keynis-navy-dark/60 backdrop-blur-sm">
                    <ul className="site-container grid grid-cols-2 sm:grid-cols-5">
                        {heroServices.map((s) => (
                            <li key={s.label} className="last:col-span-2 sm:last:col-span-1">
                                <Link href={s.href} className="flex min-h-[56px] items-center gap-2 font-display text-lg font-semibold text-white transition hover:text-slate-300">
                                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-keynis-red" />
                                    {s.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </section>

            {/* Modèle */}
            <section className="site-container py-20">
                <Reveal className="max-w-2xl">
                    <p className="eyebrow mb-3">Votre point d'entrée</p>
                    <h2 className="section-title">Un besoin, une offre ou un flux à organiser ?</h2>
                </Reveal>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {paths.map((item, i) => (
                        <Reveal key={item.q} index={i}>
                            <Link href={item.href} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-200 hover:border-keynis-navy hover:shadow-lg">
                                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-keynis-navy text-white">
                                    <Icon name={item.icon} />
                                </span>
                                <h3 className="mt-5 text-xl font-bold text-keynis-navy">{item.q}</h3>
                                <p className="mt-2 flex-1 text-slate-600">{item.a}</p>
                                <span className="link-arrow mt-5">{item.cta} <span aria-hidden="true">→</span></span>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Activités */}
            <section className="bg-keynis-gray py-20">
                <div className="site-container">
                    <Reveal>
                        <p className="eyebrow mb-3">Nos activités</p>
                        <h2 className="section-title">Du sourcing à la livraison, un seul interlocuteur</h2>
                    </Reveal>
                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {activities.map((a, i) => (
                            <Reveal key={a.title} index={i} className={a.span}>
                                <Link href={a.href} className="group relative isolate flex h-full min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl bg-keynis-navy-dark p-6">
                                    <Photo
                                        name={a.image}
                                        sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                                        className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-keynis-navy-dark via-keynis-navy-dark/70 to-keynis-navy-dark/10" />
                                    <h3 className="text-2xl font-bold text-white">{a.title}</h3>
                                    <p className="mt-1 text-sm text-slate-100">{a.desc}</p>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location d'actifs */}
            <section className="site-container py-20">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <Reveal className="overflow-hidden rounded-2xl">
                        <Photo
                            name="excavator"
                            alt="Pelle hydraulique sur chantier"
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="aspect-[4/3] w-full object-cover"
                        />
                    </Reveal>
                    <Reveal index={1}>
                        <p className="eyebrow mb-3">Location de véhicules</p>
                        <h2 className="section-title">
                            Référencement et location d'actifs&nbsp;: véhicules, engins BTP, machines agricoles et infrastructures.
                        </h2>
                        <p className="mt-4 text-lg text-slate-600">
                            Keynis référence des propriétaires de véhicules, d'engins BTP, de machines agricoles et d'infrastructures pour les missions professionnelles,
                            logistiques, le transport, le terrain et les opérations spéciales avec ou sans chauffeur.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/actifs?tab=recherche&family=vehicules" className="btn-primary">Demander un véhicule / engin</Link>
                            <Link href="/actifs?tab=propose&family=vehicules" className="btn-outline">Proposer un véhicule / engin</Link>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Produits & marchés */}
            {categories.length > 0 && (
                <section className="bg-keynis-gray py-20">
                    <div className="site-container">
                        <div className="flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="eyebrow mb-3">Catalogue</p>
                                <h2 className="section-title">Produits &amp; marchés</h2>
                            </div>
                            <Link href="/produits" className="link-arrow">Voir tout <span aria-hidden="true">→</span></Link>
                        </div>
                        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {categories.map((c, i) => (
                                <Reveal key={c.id} index={i}>
                                    <Link
                                        href={`/produits?category=${c.slug}`}
                                        className="flex min-h-[72px] items-center gap-4 rounded-xl bg-white px-5 py-4 font-semibold text-keynis-navy transition duration-200 hover:shadow-md"
                                    >
                                        <span className="text-keynis-red"><Icon name={c.icon} /></span>
                                        {c.name}
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Produits en vedette */}
            {featuredProducts.length > 0 && (
                <section className="site-container py-20">
                    <p className="eyebrow mb-3">Disponibles</p>
                    <h2 className="section-title">Produits en vedette</h2>
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredProducts.map((p, i) => (
                            <Reveal key={p.id} index={i}>
                                <Link
                                    href={`/actifs/${p.id}`}
                                    className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:shadow-lg"
                                >
                                    <div className="aspect-[4/3] w-full overflow-hidden">
                                        {firstImage(p.photos) ? (
                                            <img
                                                src={firstImage(p.photos)}
                                                alt={p.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <MediaPlaceholder icon="truck" />
                                        )}
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-keynis-navy">{p.name}</h3>
                                        {(p.brand || p.model) && (
                                            <p className="mt-1 text-sm text-slate-600">{[p.brand, p.model].filter(Boolean).join(' ')}</p>
                                        )}
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* Comment ça marche */}
            <section className="bg-keynis-navy-dark py-20">
                <div className="site-container">
                    <Reveal>
                        <p className="eyebrow-dark mb-3">Notre méthode</p>
                        <h2 className="text-3xl font-bold text-white sm:text-4xl">Comment fonctionne Keynis ?</h2>
                    </Reveal>
                    <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
                        {steps.map((s, i) => (
                            <Reveal as="li" key={s.n} index={i} className="relative">
                                {i < steps.length - 1 && (
                                    <span aria-hidden="true" className="absolute left-11 right-0 top-[18px] hidden h-px bg-white/25 lg:block" />
                                )}
                                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-keynis-red text-sm font-bold text-white">
                                    {s.n}
                                </div>
                                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                                <p className="mt-1 text-sm text-slate-300">{s.desc}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Market watch preview */}
            {latestArticles.length > 0 && (
                <section className="site-container py-20">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="eyebrow mb-3">Veille</p>
                            <h2 className="section-title">Market Watch</h2>
                        </div>
                        <Link href="/market-watch" className="link-arrow">Toute la veille <span aria-hidden="true">→</span></Link>
                    </div>
                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {latestArticles.map((article, i) => (
                            <Reveal key={article.id} index={i}>
                                <Link
                                    href={`/market-watch/${article.slug}`}
                                    className="block h-full rounded-2xl border border-slate-200 p-6 transition duration-200 hover:border-keynis-navy hover:shadow-lg"
                                >
                                    <p className="text-xs font-bold uppercase tracking-wide text-keynis-red-dark">{article.category}</p>
                                    <h3 className="mt-2 text-xl font-bold text-keynis-navy">{article.title}</h3>
                                    <p className="mt-2 text-sm text-slate-600 line-clamp-3">{article.excerpt}</p>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* CTA band */}
            <section className="relative isolate overflow-hidden bg-keynis-navy-dark">
                <Photo name="abidjan" className="absolute inset-0 -z-20 h-full w-full object-cover" />
                <div className="absolute inset-0 -z-10 bg-keynis-navy-dark/80" />
                <div className="site-container flex flex-col items-start justify-between gap-6 py-20 lg:flex-row lg:items-center">
                    <h2 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl">
                        Prêt à connecter votre besoin au marché ?
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/rfq" className="btn-primary">Demander un devis</Link>
                        <Link href="/partenaires" className="btn-ghost">Devenir partenaire</Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
