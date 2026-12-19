import { useRef, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';

const activitiesNav = [
    { label: 'Trading & Négoce', href: '/trading', desc: 'Achat-revente, sourcing, import-export' },
    { label: 'Commodities', href: '/commodities', desc: 'Cacao, café, anacarde, céréales' },
    { label: 'Logistics', href: '/logistics', desc: 'Transport, transit, stockage' },
    { label: 'Location & Actifs', href: '/actifs', desc: 'Véhicules, engins, équipements' },
    { label: 'Distribution', href: '/distribution', desc: 'Circuits B2B et digitaux' },
];

const navBefore = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/a-propos' },
];

const navAfter = [
    { label: 'Produits & Marchés', href: '/produits' },
    { label: 'Partenaires', href: '/partenaires' },
    { label: 'Recrutement', href: '/recrutement' },
    { label: 'Contact', href: '/contact' },
];

export const WHATSAPP_NUMBER ='+2250715258988';

function isActive(url, href) {
    return href === '/' ? url === '/' : url.startsWith(href);
}

const DEFAULT_DESCRIPTION =
    "Keynis Trading & Logistics Group : sourcing, négoce, commodities, logistique, location d'actifs et distribution en Côte d'Ivoire et à l'international.";

export default function SiteLayout({ title, description = DEFAULT_DESCRIPTION, children }) {
    const [open, setOpen] = useState(false);
    const [mobileActivitiesOpen, setMobileActivitiesOpen] = useState(false);
    const { url, props } = usePage();
    const user = props.auth?.user;
    const seo = props.seo ?? {};
    const activitiesActive = activitiesNav.some((item) => isActive(url, item.href));

    return (
        <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col bg-white">
            <a
                href="#contenu"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-keynis-navy focus:shadow-lg"
            >
                Aller au contenu
            </a>

            <Head title={title}>
                <meta name="description" content={description} />
                <meta property="og:title" content={title ? `${title} | Keynis Trading & Logistics Group` : 'Keynis Trading & Logistics Group'} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Keynis Trading & Logistics Group" />
                <meta property="og:locale" content="fr_FR" />
                <meta property="og:image" content={seo.image ?? '/images/logo-keynis.png'} />
                {/* Canonical et robots calculés côté serveur (App\Support\Seo) : on les répète ici car
                    Inertia retire les balises « inertia » du HTML initial à l'hydratation. */}
                {seo.canonical && <link rel="canonical" href={seo.canonical} />}
                {seo.canonical && <meta property="og:url" content={seo.canonical} />}
                {seo.robots && <meta name="robots" content={seo.robots} />}
            </Head>

            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-2" aria-label="Keynis, retour à l'accueil">
                        <img
                            src="/images/logo-keynis.png"
                            alt="Keynis Trading & Logistics Group"
                            className="h-10 w-auto sm:h-12"
                        />
                    </Link>

                    <nav aria-label="Navigation principale" className="hidden items-center gap-5 xl:flex xl:gap-6">
                        {navBefore.map((item) => (
                            <NavLink key={item.href} href={item.href} active={isActive(url, item.href)}>
                                {item.label}
                            </NavLink>
                        ))}

                        <ActivitiesDropdown active={activitiesActive} />

                        {navAfter.map((item) => (
                            <NavLink key={item.href} href={item.href} active={isActive(url, item.href)}>
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-4 xl:flex">
                        <Link href={user ? '/dashboard' : '/login'} className="text-sm font-semibold text-keynis-navy hover:text-keynis-red-dark">
                            {user ? user.name : 'Se connecter'}
                        </Link>
                        <Link href="/rfq" className="btn-primary px-5">Demander un devis</Link>
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-keynis-navy xl:hidden"
                        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                        aria-expanded={open}
                    >
                        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {open ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                <AnimatePresence>
                    {open && (
                        <motion.nav
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden border-t border-slate-100 bg-white xl:hidden"
                        >
                            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
                                {navBefore.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`rounded-md px-3 py-2.5 text-base font-semibold ${isActive(url, item.href) ? 'bg-keynis-gray text-keynis-red' : 'text-keynis-navy hover:bg-keynis-gray'}`}
                                        onClick={() => setOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                ))}

                                <button
                                    type="button"
                                    onClick={() => setMobileActivitiesOpen((v) => !v)}
                                    aria-expanded={mobileActivitiesOpen}
                                    className={`flex items-center justify-between rounded-md px-3 py-2.5 text-base font-semibold ${activitiesActive ? 'text-keynis-red' : 'text-keynis-navy'}`}
                                >
                                    Activités
                                    <svg className={`h-4 w-4 transition-transform ${mobileActivitiesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <AnimatePresence>
                                    {mobileActivitiesOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="overflow-hidden pl-3"
                                        >
                                            {activitiesNav.map((item) => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    className={`block rounded-md px-3 py-2.5 text-base font-semibold ${isActive(url, item.href) ? 'bg-keynis-gray text-keynis-red' : 'text-slate-600 hover:bg-keynis-gray'}`}
                                                    onClick={() => setOpen(false)}
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {navAfter.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`rounded-md px-3 py-2.5 text-base font-semibold ${isActive(url, item.href) ? 'bg-keynis-gray text-keynis-red' : 'text-keynis-navy hover:bg-keynis-gray'}`}
                                        onClick={() => setOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                ))}

                                <Link href="/rfq" className="btn-primary mt-2" onClick={() => setOpen(false)}>
                                    Demander un devis
                                </Link>
                                <Link
                                    href={user ? '/dashboard' : '/login'}
                                    className="rounded-md px-3 py-2 text-center text-sm font-semibold text-keynis-navy"
                                    onClick={() => setOpen(false)}
                                >
                                    {user ? user.name : 'Se connecter'}
                                </Link>
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>

            <motion.main
                id="contenu"
                key={url}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1"
            >
                {children}
            </motion.main>

            <Footer />

            <a
                href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 print:hidden"
                aria-label="Contacter Keynis sur WhatsApp"
            >
                {/* Glyphe officiel WhatsApp (tracé Simple Icons, CC0) */}
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
            </a>
        </div>
        </MotionConfig>
    );
}

function NavLink({ href, active, children }) {
    return (
        <Link
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`relative whitespace-nowrap py-1 text-[15px] font-semibold transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-keynis-red after:transition-all ${
                active
                    ? 'text-keynis-red-dark after:w-full'
                    : 'text-keynis-navy after:w-0 hover:text-keynis-red-dark hover:after:w-full'
            }`}
        >
            {children}
        </Link>
    );
}

function ActivitiesDropdown({ active }) {
    const [open, setOpen] = useState(false);
    const closeTimer = useRef(null);

    function handleEnter() {
        clearTimeout(closeTimer.current);
        setOpen(true);
    }

    function handleLeave() {
        closeTimer.current = setTimeout(() => setOpen(false), 150);
    }

    return (
        <div className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className={`relative flex items-center gap-1 py-1 text-[15px] font-semibold transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-keynis-red after:transition-all ${
                    active || open
                        ? 'text-keynis-red-dark after:w-full'
                        : 'text-keynis-navy after:w-0 hover:text-keynis-red-dark hover:after:w-full'
                }`}
            >
                Activités
                <svg className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 mt-4 w-72 -translate-x-1/2 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl"
                    >
                        {activitiesNav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="block rounded-xl px-4 py-2.5 transition hover:bg-keynis-gray"
                            >
                                <p className="text-sm font-bold text-keynis-navy">{item.label}</p>
                                <p className="text-xs text-slate-500">{item.desc}</p>
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function Footer() {
    return (
        <footer className="border-t-4 border-keynis-red bg-keynis-navy-dark text-slate-200 print:hidden">
            <div className="site-container py-14">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <img
                            src="/images/logo-keynis.png"
                            alt="Keynis"
                            className="mb-4 h-14 w-auto rounded-lg bg-white p-1.5"
                        />
                        <p className="text-sm text-slate-300">
                            Identifier les opportunités. Approvisionner les marchés. Organiser les flux.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">Activités</h3>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li><Link href="/trading" className="hover:text-white">Trading & Négoce</Link></li>
                            <li><Link href="/commodities" className="hover:text-white">Commodities & Agribusiness</Link></li>
                            <li><Link href="/logistics" className="hover:text-white">Logistics & Supply Chain</Link></li>
                            <li><Link href="/actifs" className="hover:text-white">Location & Actifs</Link></li>
                            <li><Link href="/distribution" className="hover:text-white">Distribution</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">Ressources</h3>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li><Link href="/produits" className="hover:text-white">Produits & Marchés</Link></li>
                            <li><Link href="/partenaires" className="hover:text-white">Partenaires</Link></li>
                            <li><Link href="/market-watch" className="hover:text-white">Market Watch</Link></li>
                            <li><Link href="/projets" className="hover:text-white">Projets & Réalisations</Link></li>
                            <li><Link href="/ressources" className="hover:text-white">Ressources</Link></li>
                            <li><Link href="/recrutement" className="hover:text-white">Recrutement</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">Contact</h3>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li>Angré Les Oscars, Cocody, Abidjan</li>
                            <li><a href="tel:+2252722584016" className="hover:text-white">+225 27 22 58 40 16</a></li>
                            <li><a href="mailto:contact@keynisgroup.ci" className="hover:text-white">contact@keynisgroup.ci</a></li>
                            <li>
                                <Link href="/rfq" className="font-semibold text-white underline underline-offset-4 hover:no-underline">
                                    Faire une demande RFQ →
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
                    <p>© {new Date().getFullYear()} Keynis Trading & Logistics Group. Tous droits réservés.</p>
                    <p className="tracking-wide">CONNECTER • SOURCER • LIVRER • EXCELLER</p>
                </div>
            </div>
        </footer>
    );
}
