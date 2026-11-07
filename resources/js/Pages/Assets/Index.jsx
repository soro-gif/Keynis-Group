import { useEffect, useMemo, useState } from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';
import Photo from '@/Components/Site/Photo';
import Reveal from '@/Components/Motion/Reveal';
import MediaPlaceholder from '@/Components/Site/MediaPlaceholder';
import ImageField from '@/Components/Form/ImageField';
import StepIndicator from '@/Components/Form/StepIndicator';
import StepNav from '@/Components/Form/StepNav';
import { isStepValid } from '@/utils/steps';
import { firstImage } from '@/utils/media';
import { assetPrice, whatsappLink } from '@/utils/assets';

const vehicleCategories = ['Berline de prestige', 'Toyota 4x4', 'Pick Up', 'Autre'];
const availableDaysOptions = ['Lundi–Vendredi', 'Week-end', 'Tous les jours'];
const scheduleOptions = ['Journée', 'Nuit', '24h/24 selon mission'];
const serviceZoneOptions = ['Abidjan', 'Intérieur', 'National', 'Sous-région'];
const durationTypeOptions = ['Ponctuelle', 'Journalière', 'Hebdomadaire', 'Longue durée'];
const withDriverOptions = ['Oui', 'Non', 'Selon mission'];
const documentOptions = [
    'Copie de la carte grise',
    "Copie de l'assurance en cours de validité",
    "Pièce d'identité du propriétaire / représentant",
    'Photos récentes du véhicule (extérieur + intérieur)',
    'Tout document complémentaire utile à la mission',
];

const families = [
    { value: 'vehicules', label: 'Véhicules', icon: 'car', image: 'truck' },
    { value: 'engins_btp', label: 'Engins BTP', icon: 'truck', image: 'excavator' },
    { value: 'machines_agricoles', label: 'Machines agricoles', icon: 'leaf', image: 'fields' },
    { value: 'equipements', label: 'Équipements', icon: 'cog', image: 'worksite' },
    { value: 'infrastructures', label: 'Infrastructures', icon: 'building', image: 'warehouse' },
];

const tabs = [
    ['parcourir', 'Parcourir les actifs', 'search'],
    ['recherche', 'Je recherche un actif', 'target'],
    ['propose', 'Je propose un actif', 'briefcase'],
];

export default function AssetsIndex({ assets, categories, filters }) {
    const initialParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const requestedTab = initialParams?.get('tab');
    const requestedFamily = initialParams?.get('family');
    const [tab, setTab] = useState(['parcourir', 'recherche', 'propose'].includes(requestedTab) ? requestedTab : 'parcourir');
    const family = families.find((f) => f.value === (filters?.family ?? requestedFamily));

    return (
        <SiteLayout
            title="Location & Mobilisation d'actifs"
            description="Keynis connecte propriétaires d'actifs et entreprises ayant des besoins de mobilisation : véhicules, engins BTP, machines agricoles et infrastructures."
        >
            <AssetsHero family={family} filters={filters} onSearch={() => setTab('parcourir')} />

            <section className="site-container pb-20">
                <div
                    role="tablist"
                    aria-label="Location & Actifs"
                    className="relative z-10 mx-auto -mt-8 flex max-w-3xl flex-col gap-1 rounded-2xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200 sm:flex-row"
                >
                    {tabs.map(([key, label, icon]) => (
                        <button
                            key={key}
                            type="button"
                            role="tab"
                            aria-selected={tab === key}
                            onClick={() => setTab(key)}
                            className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-colors duration-200 ${tab === key ? 'bg-keynis-navy text-white' : 'text-slate-600 hover:bg-keynis-gray hover:text-keynis-navy'}`}
                        >
                            <Icon name={icon} className="h-5 w-5" />
                            {label}
                        </button>
                    ))}
                </div>

                {tab === 'parcourir' && (
                    <BrowseAssets assets={assets} filters={filters} onRequest={() => setTab('recherche')} />
                )}
                {tab === 'recherche' && <SearchAssetForm initialFamily={requestedFamily ?? filters?.family} />}
                {tab === 'propose' && <ProposeAssetForm categories={categories} initialFamily={requestedFamily} />}
            </section>
        </SiteLayout>
    );
}

function AssetsHero({ family, filters, onSearch }) {
    const [q, setQ] = useState(filters?.q ?? '');
    const [selectedFamily, setSelectedFamily] = useState(family?.value ?? '');
    const isVehicle = family?.value === 'vehicules';

    function search(nextFamily = selectedFamily) {
        onSearch();
        router.get(
            '/actifs',
            { family: nextFamily || undefined, q: q.trim() || undefined },
            { preserveState: true, preserveScroll: true },
        );
    }

    function pickFamily(value) {
        const next = selectedFamily === value ? '' : value;
        setSelectedFamily(next);
        search(next);
    }

    return (
        <section className="relative isolate overflow-hidden bg-keynis-navy-dark print:hidden">
            <Photo
                name={family?.image ?? 'excavator'}
                priority
                className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-keynis-navy-dark/90 via-keynis-navy-dark/75 to-keynis-navy-dark/95" />

            <div className="site-container pb-24 pt-16 text-center lg:pb-28 lg:pt-20">
                <p className="eyebrow-dark mb-4 justify-center">Location & Actifs</p>
                <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                    {isVehicle ? (
                        <>Location de <span className="text-keynis-red">véhicules</span> en Côte d'Ivoire</>
                    ) : (
                        <>Véhicules, engins BTP, <span className="text-keynis-red">machines</span> et infrastructures</>
                    )}
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-200">
                    {isVehicle
                        ? 'Berlines de prestige, 4x4 et pick-up, avec ou sans chauffeur, mobilisés auprès de propriétaires vérifiés.'
                        : "Keynis connecte propriétaires d'actifs et entreprises ayant des besoins de mobilisation."}
                </p>

                <form
                    role="search"
                    onSubmit={(e) => {
                        e.preventDefault();
                        search();
                    }}
                    className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 rounded-2xl bg-white p-3 text-left shadow-2xl sm:flex-row"
                >
                    <label htmlFor="asset-family" className="sr-only">Catégorie</label>
                    <select
                        id="asset-family"
                        value={selectedFamily}
                        onChange={(e) => setSelectedFamily(e.target.value)}
                        className="input min-h-[48px] sm:w-56"
                    >
                        <option value="">Toutes catégories</option>
                        {families.map((f) => (
                            <option key={f.value} value={f.value}>{f.label}</option>
                        ))}
                    </select>
                    <label htmlFor="asset-q" className="sr-only">Marque, modèle ou ville</label>
                    <input
                        id="asset-q"
                        type="search"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Marque, modèle ou ville (ex : Toyota, Abidjan)"
                        className="input min-h-[48px] flex-1"
                    />
                    <button
                        type="submit"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-keynis-red px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-keynis-red-dark"
                    >
                        <Icon name="search" className="h-5 w-5" />
                        Rechercher
                    </button>
                </form>

                <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-4 gap-y-6 sm:gap-x-8">
                    {families.map((f) => {
                        const active = selectedFamily === f.value;
                        return (
                            <li key={f.value}>
                                <button
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => pickFamily(f.value)}
                                    className="group flex w-24 flex-col items-center gap-2 text-sm font-semibold text-white"
                                >
                                    <span
                                        className={`flex h-16 w-16 items-center justify-center rounded-full border-2 transition-colors duration-200 sm:h-20 sm:w-20 ${active ? 'border-keynis-red bg-keynis-red' : 'border-white/80 group-hover:border-keynis-red group-hover:bg-white/10'}`}
                                    >
                                        <Icon name={f.icon} className="h-8 w-8" />
                                    </span>
                                    {f.label}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

function BrowseAssets({ assets, filters, onRequest }) {
    const familyLabel = families.find((f) => f.value === filters?.family)?.label;
    const hasFeatured = assets.current_page === 1 && assets.data.length >= 3;

    return (
        <div className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="eyebrow">{familyLabel ?? 'Tous les actifs'}</p>
                    <h2 className="mt-3 text-3xl font-bold text-keynis-navy sm:text-4xl">
                        {filters?.q ? `Résultats pour « ${filters.q} »` : 'Disponibles à la location'}
                    </h2>
                </div>
                <p className="text-sm font-semibold text-slate-500">
                    {assets.total} {assets.total > 1 ? 'actifs' : 'actif'}
                </p>
            </div>

            {assets.data.length > 0 ? (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {assets.data.map((asset, i) => {
                        const featured = hasFeatured && i === 0;
                        return (
                            <Reveal key={asset.id} index={i} className={featured ? 'sm:col-span-2 lg:row-span-2' : ''}>
                                <AssetCard asset={asset} featured={featured} />
                            </Reveal>
                        );
                    })}
                </div>
            ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-keynis-gray/60 px-6 py-14 text-center">
                    <Icon name="search" className="mx-auto h-10 w-10 text-slate-400" />
                    <p className="mt-4 text-lg font-bold text-keynis-navy">Aucun actif ne correspond à votre recherche</p>
                    <p className="mx-auto mt-2 max-w-md text-slate-600">
                        Décrivez votre besoin : notre équipe mobilise son réseau de propriétaires pour vous.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <button
                            type="button"
                            onClick={onRequest}
                            className="rounded-full bg-keynis-red px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-keynis-red-dark"
                        >
                            Je recherche un actif
                        </button>
                        {(filters?.family || filters?.q) && (
                            <Link
                                href="/actifs"
                                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-keynis-navy transition-colors hover:border-keynis-navy"
                            >
                                Voir tous les actifs
                            </Link>
                        )}
                    </div>
                </div>
            )}

            <Pagination links={assets.links} />
        </div>
    );
}

function AssetCard({ asset, featured }) {
    const photo = firstImage(asset.photos);
    const photoCount = asset.photos?.length ?? 0;
    const price = assetPrice(asset);
    const subtitle = [asset.brand, asset.model].filter(Boolean).join(' ');

    return (
        <Link
            href={`/actifs/${asset.id}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-keynis-red/40 hover:shadow-xl"
        >
            <div className={`relative overflow-hidden bg-keynis-gray ${featured ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[22rem] lg:flex-1' : 'aspect-[4/3]'}`}>
                {photo ? (
                    <img
                        src={photo}
                        alt={asset.name}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0"><MediaPlaceholder /></div>
                )}
                <span className="absolute -left-11 top-6 w-44 -rotate-45 bg-keynis-red py-1 text-center text-xs font-bold uppercase tracking-wide text-white shadow-md">
                    Disponible
                </span>
                {asset.category && (
                    <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-xs font-bold text-keynis-navy backdrop-blur">
                        {asset.category.name}
                    </span>
                )}
                {photoCount > 1 && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                        <Icon name="image" className="h-4 w-4" />
                        {photoCount}
                    </span>
                )}
            </div>

            <div className="flex flex-col p-5">
                <h3 className={`truncate font-bold text-keynis-navy ${featured ? 'text-xl lg:text-2xl' : 'text-lg'}`} title={asset.name}>
                    {asset.name}
                </h3>
                {subtitle && <p className="mt-0.5 truncate text-sm text-slate-500">{subtitle}</p>}

                <p className="mt-3 truncate text-2xl font-extrabold text-keynis-navy">
                    {price ? (
                        <>
                            {price.amount}
                            {price.unit && <span className="ml-1 text-sm font-semibold text-slate-500">{price.unit}</span>}
                        </>
                    ) : (
                        <span className="text-keynis-red">Sur devis</span>
                    )}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                    {asset.year && (
                        <span className="rounded-md bg-keynis-red px-2.5 py-1 text-xs font-bold text-white">{asset.year}</span>
                    )}
                    {asset.transmission && <span>{asset.transmission}</span>}
                    {asset.location && (
                        <span className="inline-flex items-center gap-1">
                            <Icon name="pin" className="h-4 w-4" />
                            {asset.location}
                        </span>
                    )}
                    <span className="ml-auto font-bold text-keynis-red transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                </div>
            </div>
        </Link>
    );
}

function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav aria-label="Pagination" className="mt-12 flex flex-wrap justify-center gap-2">
            {links.map((link, i) => {
                const className = `min-w-[44px] rounded-lg px-3 py-2.5 text-center text-sm font-semibold ${link.active ? 'bg-keynis-navy text-white' : 'bg-keynis-gray text-slate-600'}`;
                return link.url ? (
                    <Link
                        key={i}
                        href={link.url}
                        aria-current={link.active ? 'page' : undefined}
                        className={`${className} transition-colors hover:bg-keynis-navy hover:text-white`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span key={i} className={`${className} opacity-50`} dangerouslySetInnerHTML={{ __html: link.label }} />
                );
            })}
        </nav>
    );
}

function SearchAssetForm({ initialFamily }) {
    const isVehicle = initialFamily === 'vehicules';
    const steps = [
        [
            'document',
            'Décrivez votre besoin',
            isVehicle
                ? "Catégorie de véhicule, période, zone d'intervention, avec ou sans chauffeur."
                : 'Catégorie, localisation, période et caractéristiques attendues.',
        ],
        ['network', 'Nous mobilisons notre réseau', 'Notre équipe sollicite les propriétaires référencés et vérifie les disponibilités.'],
        ['check', 'Recevez une proposition', 'Une offre adaptée vous est transmise, avec tarif et conditions de mise à disposition.'],
    ];

    return (
        <div className="mt-14 grid gap-8 lg:grid-cols-5">
            <div className="rounded-2xl bg-keynis-navy p-8 text-white lg:col-span-2">
                <p className="eyebrow-dark">Demande RFQ</p>
                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                    {isVehicle ? 'Vous cherchez un véhicule ?' : 'Vous cherchez un actif ?'}
                </h2>
                <p className="mt-4 text-slate-200">
                    {isVehicle
                        ? "Décrivez précisément le véhicule recherché (catégorie, période, zone d'intervention, avec ou sans chauffeur) via notre formulaire de demande RFQ. Notre équipe mobilisera son réseau de propriétaires de véhicules."
                        : "Décrivez précisément l'actif recherché (catégorie, localisation, période, caractéristiques) via notre formulaire de demande RFQ. Notre équipe mobilisera son réseau de propriétaires."}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                    <Link
                        href={isVehicle ? '/rfq?type=recherche_actif&subject=V%C3%A9hicule' : '/rfq?type=recherche_actif'}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-keynis-red px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-keynis-red-dark"
                    >
                        {isVehicle ? 'Demander un véhicule' : 'Rechercher un actif'}
                    </Link>
                    <a
                        href={whatsappLink(isVehicle ? 'Bonjour Keynis, je recherche un véhicule.' : 'Bonjour Keynis, je recherche un actif.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                    >
                        Écrire sur WhatsApp
                    </a>
                </div>
            </div>

            <ol className="grid gap-4 lg:col-span-3">
                {steps.map(([icon, title, text], i) => (
                    <li key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
                        <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-keynis-red/10 text-keynis-red">
                            <Icon name={icon} />
                        </span>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-keynis-red">Étape {i + 1}</p>
                            <h3 className="mt-1 font-bold text-keynis-navy">{title}</h3>
                            <p className="mt-1 text-sm text-slate-600">{text}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
}

function ProposeAssetForm({ categories, initialFamily }) {
    const [step, setStep] = useState(0);
    const preselectedCategory = initialFamily ? categories.find((c) => c.family === initialFamily) : null;
    const { data, setData, post, transform, processing, errors } = useForm({
        category_id: preselectedCategory ? String(preselectedCategory.id) : '',
        owner_name: '',
        owner_type: '',
        owner_company: '',
        owner_phone: '',
        owner_whatsapp: '',
        owner_email: '',
        id_number: '',
        address: '',
        city: '',
        contact_person: '',
        contact_role: '',
        name: '',
        brand: '',
        model: '',
        year: '',
        capacity: '',
        location: '',
        availability: '',
        indicative_price: '',
        description: '',
        image: null,
        vehicle_category: '',
        vehicle_category_other: '',
        registration: '',
        color: '',
        mileage: '',
        condition: '',
        transmission: '',
        engine: '',
        air_conditioning: '',
        equipment: '',
        intervention_zone: '',
        driver_available: '',
        available_days: [],
        schedule: [],
        service_zone: [],
        duration_type: [],
        with_driver: '',
        price_per_day: '',
        price_per_mission: '',
        documents_provided: [],
        agreement: false,
    });

    const isVehicle = categories.find((c) => String(c.id) === String(data.category_id))?.family === 'vehicules';

    const proposeSteps = useMemo(() => {
        const s = [
            {
                title: 'Propriétaire',
                required: ['owner_name', 'owner_type', 'owner_phone', 'owner_email', 'address', 'city'],
                fields: ['owner_name', 'owner_type', 'owner_company', 'owner_phone', 'owner_whatsapp', 'owner_email', 'id_number', 'address', 'city', 'contact_person', 'contact_role'],
            },
            {
                title: 'Actif',
                required: ['category_id', 'name'],
                fields: isVehicle ? ['image', 'category_id', 'name'] : ['image', 'category_id', 'name', 'brand', 'model', 'year', 'capacity'],
            },
        ];
        if (isVehicle) {
            s.push({
                title: 'Véhicule',
                required: ['brand', 'model', 'year', 'registration', 'color', 'condition', 'availability', 'intervention_zone'],
                fields: ['vehicle_category', 'vehicle_category_other', 'brand', 'model', 'year', 'registration', 'color', 'capacity', 'mileage', 'condition', 'transmission', 'engine', 'air_conditioning', 'equipment', 'availability', 'intervention_zone', 'driver_available', 'description'],
            });
            s.push({ title: 'Disponibilité', required: [], fields: ['available_days', 'schedule', 'service_zone', 'duration_type', 'with_driver', 'price_per_day', 'price_per_mission'] });
            s.push({ title: 'Documents', required: [], fields: ['documents_provided'] });
        } else {
            s.push({ title: 'Détails', required: [], fields: ['location', 'indicative_price', 'description'] });
        }
        s.push({ title: 'Engagement', required: [], fields: ['agreement'] });
        return s;
    }, [isVehicle]);

    useEffect(() => {
        setStep((s) => Math.min(s, proposeSteps.length - 1));
    }, [proposeSteps.length]);

    useEffect(() => {
        const errorKeys = Object.keys(errors);
        if (errorKeys.length === 0) return;
        const idx = proposeSteps.findIndex((s) => s.fields.some((f) => errorKeys.includes(f)));
        if (idx !== -1) setStep(idx);
    }, [errors, proposeSteps]);

    function toggleValue(field, value) {
        const current = data[field];
        setData(field, current.includes(value) ? current.filter((v) => v !== value) : [...current, value]);
    }

    function submit(e) {
        e.preventDefault();
        const isLast = step === proposeSteps.length - 1;
        if (!isLast) {
            if (!isStepValid(data, proposeSteps[step].required)) return;
            setStep((s) => s + 1);
            return;
        }
        if (!data.agreement) return;
        transform((d) => ({
            ...d,
            vehicle_category: d.vehicle_category === 'Autre' && d.vehicle_category_other ? d.vehicle_category_other : d.vehicle_category,
        }));
        post('/actifs', { preserveScroll: true, forceFormData: true });
    }

    const stepTitle = proposeSteps[step].title;

    return (
        <form onSubmit={submit} className="mt-8 max-w-2xl space-y-4">

            <StepIndicator steps={proposeSteps.map((s) => s.title)} current={step} />

            {stepTitle === 'Propriétaire' && (
                <>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">Informations sur le propriétaire</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label="Nom & Prénoms / Raison sociale" required error={errors.owner_name}>
                            <input
                                value={data.owner_name}
                                onChange={(e) => setData('owner_name', e.target.value)}
                                placeholder="Ex : Koffi Jean-Baptiste"
                                required
                                className="input"
                            />
                        </Field>
                        <Field label="Type de propriétaire" required error={errors.owner_type}>
                            <select value={data.owner_type} onChange={(e) => setData('owner_type', e.target.value)} required className="input">
                                <option value="">Sélectionner...</option>
                                <option value="particulier">Particulier</option>
                                <option value="entreprise">Entreprise</option>
                                <option value="autre">Autre</option>
                            </select>
                        </Field>
                        <Field label="Téléphone" required error={errors.owner_phone}>
                            <input
                                value={data.owner_phone}
                                onChange={(e) => setData('owner_phone', e.target.value)}
                                placeholder="Ex : 07 15 25 89 89"
                                required
                                className="input"
                            />
                        </Field>
                        <Field label="WhatsApp" error={errors.owner_whatsapp}>
                            <input
                                value={data.owner_whatsapp}
                                onChange={(e) => setData('owner_whatsapp', e.target.value)}
                                placeholder="Si différent du téléphone"
                                className="input"
                            />
                        </Field>
                        <Field label="E-mail" required error={errors.owner_email}>
                            <input
                                type="email"
                                value={data.owner_email}
                                onChange={(e) => setData('owner_email', e.target.value)}
                                placeholder="Ex : nom@email.com"
                                required
                                className="input"
                            />
                        </Field>
                        <Field label="N° CNI / RCCM / CNPS / Autre" error={errors.id_number}>
                            <input
                                value={data.id_number}
                                onChange={(e) => setData('id_number', e.target.value)}
                                placeholder="Numéro de la pièce"
                                className="input"
                            />
                        </Field>
                        <Field label="Entreprise (si applicable)" error={errors.owner_company}>
                            <input
                                value={data.owner_company}
                                onChange={(e) => setData('owner_company', e.target.value)}
                                placeholder="Nom de l'entreprise"
                                className="input"
                            />
                        </Field>
                        <Field label="Adresse" required error={errors.address}>
                            <input
                                value={data.address}
                                onChange={(e) => setData('address', e.target.value)}
                                placeholder="Ex : Cocody, Rue des Jardins"
                                required
                                className="input"
                            />
                        </Field>
                        <Field label="Ville / Commune" required error={errors.city}>
                            <input
                                value={data.city}
                                onChange={(e) => setData('city', e.target.value)}
                                placeholder="Ex : Abidjan"
                                required
                                className="input"
                            />
                        </Field>
                        <Field label="Personne à contacter" error={errors.contact_person}>
                            <input
                                value={data.contact_person}
                                onChange={(e) => setData('contact_person', e.target.value)}
                                placeholder="Si différente du propriétaire"
                                className="input"
                            />
                        </Field>
                        <Field label="Fonction / Qualité" error={errors.contact_role}>
                            <input
                                value={data.contact_role}
                                onChange={(e) => setData('contact_role', e.target.value)}
                                placeholder="Ex : Gérant, Représentant"
                                className="input"
                            />
                        </Field>
                    </div>
                </>
            )}

            {stepTitle === 'Actif' && (
                <>
                    <ImageField value={data.image} onChange={(file) => setData('image', file)} error={errors.image} />

                    <Field label="Catégorie" required error={errors.category_id}>
                        <select value={data.category_id} onChange={(e) => setData('category_id', e.target.value)} required className="input">
                            <option value="">Sélectionner...</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Nom de l'actif" required error={errors.name}>
                        <input
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Ex : Camion benne 10T"
                            required
                            className="input"
                        />
                    </Field>

                    {!isVehicle && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field label="Marque" error={errors.brand}>
                                <input value={data.brand} onChange={(e) => setData('brand', e.target.value)} placeholder="Ex : Caterpillar" className="input" />
                            </Field>
                            <Field label="Modèle" error={errors.model}>
                                <input value={data.model} onChange={(e) => setData('model', e.target.value)} placeholder="Ex : 320D" className="input" />
                            </Field>
                            <Field label="Année" error={errors.year}>
                                <input value={data.year} onChange={(e) => setData('year', e.target.value)} placeholder="Ex : 2020" className="input" />
                            </Field>
                            <Field label="Capacité" error={errors.capacity}>
                                <input value={data.capacity} onChange={(e) => setData('capacity', e.target.value)} placeholder="Ex : 10 tonnes" className="input" />
                            </Field>
                        </div>
                    )}
                </>
            )}

            {stepTitle === 'Véhicule' && (
                <>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">Informations sur le véhicule</h3>

                    <Field label="Catégorie recherchée">
                        <PillSelect options={vehicleCategories} value={data.vehicle_category} onChange={(v) => setData('vehicle_category', v)} />
                        {data.vehicle_category === 'Autre' && (
                            <input
                                value={data.vehicle_category_other}
                                placeholder="Précisez la catégorie"
                                onChange={(e) => setData('vehicle_category_other', e.target.value)}
                                className="input mt-2"
                            />
                        )}
                    </Field>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label="Marque" required error={errors.brand}>
                            <input value={data.brand} onChange={(e) => setData('brand', e.target.value)} placeholder="Ex : Toyota" required className="input" />
                        </Field>
                        <Field label="Modèle" required error={errors.model}>
                            <input value={data.model} onChange={(e) => setData('model', e.target.value)} placeholder="Ex : Land Cruiser Prado" required className="input" />
                        </Field>
                        <Field label="Année" required error={errors.year}>
                            <input value={data.year} onChange={(e) => setData('year', e.target.value)} placeholder="Ex : 2021" required className="input" />
                        </Field>
                        <Field label="Immatriculation" required error={errors.registration}>
                            <input value={data.registration} onChange={(e) => setData('registration', e.target.value)} placeholder="Ex : CI 1234 AB 01" required className="input" />
                        </Field>
                        <Field label="Couleur" required error={errors.color}>
                            <input value={data.color} onChange={(e) => setData('color', e.target.value)} placeholder="Ex : Gris métallisé" required className="input" />
                        </Field>
                        <Field label="Nombre de places" error={errors.capacity}>
                            <input value={data.capacity} onChange={(e) => setData('capacity', e.target.value)} placeholder="Ex : 5" className="input" />
                        </Field>
                        <Field label="Kilométrage" error={errors.mileage}>
                            <input value={data.mileage} onChange={(e) => setData('mileage', e.target.value)} placeholder="Ex : 45 000 km" className="input" />
                        </Field>
                        <Field label="État général" required error={errors.condition}>
                            <input value={data.condition} onChange={(e) => setData('condition', e.target.value)} placeholder="Ex : Très bon état" required className="input" />
                        </Field>
                        <Field label="Transmission" error={errors.transmission}>
                            <input value={data.transmission} onChange={(e) => setData('transmission', e.target.value)} placeholder="Ex : Automatique" className="input" />
                        </Field>
                        <Field label="Motorisation" error={errors.engine}>
                            <input value={data.engine} onChange={(e) => setData('engine', e.target.value)} placeholder="Ex : Diesel 3.0L" className="input" />
                        </Field>
                        <Field label="Climatisation" error={errors.air_conditioning}>
                            <input value={data.air_conditioning} onChange={(e) => setData('air_conditioning', e.target.value)} placeholder="Ex : Oui" className="input" />
                        </Field>
                        <Field label="GPS / Équipements" error={errors.equipment}>
                            <input value={data.equipment} onChange={(e) => setData('equipment', e.target.value)} placeholder="Ex : GPS, caméra de recul" className="input" />
                        </Field>
                        <Field label="Disponibilité" required error={errors.availability}>
                            <input value={data.availability} onChange={(e) => setData('availability', e.target.value)} placeholder="Ex : Immédiate" required className="input" />
                        </Field>
                        <Field label="Zone d'intervention" required error={errors.intervention_zone}>
                            <input value={data.intervention_zone} onChange={(e) => setData('intervention_zone', e.target.value)} placeholder="Ex : Abidjan et intérieur du pays" required className="input" />
                        </Field>
                        <Field label="Conducteur disponible ?" error={errors.driver_available}>
                            <input value={data.driver_available} onChange={(e) => setData('driver_available', e.target.value)} placeholder="Ex : Oui, sur demande" className="input" />
                        </Field>
                    </div>

                    <Field label="Observations / caractéristiques particulières" error={errors.description}>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            placeholder="Toute information utile sur le véhicule..."
                            className="input"
                            rows={3}
                        />
                    </Field>
                </>
            )}

            {stepTitle === 'Détails' && (
                <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label="Localisation" error={errors.location}>
                            <input value={data.location} onChange={(e) => setData('location', e.target.value)} placeholder="Ex : Abidjan, Yopougon" className="input" />
                        </Field>
                        <Field label="Prix indicatif" error={errors.indicative_price}>
                            <input value={data.indicative_price} onChange={(e) => setData('indicative_price', e.target.value)} placeholder="Ex : 150 000 FCFA / jour" className="input" />
                        </Field>
                    </div>

                    <Field label="Description" error={errors.description}>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            placeholder="Décrivez l'actif et ses conditions d'utilisation..."
                            className="input"
                            rows={3}
                        />
                    </Field>
                </>
            )}

            {stepTitle === 'Disponibilité' && (
                <>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">Disponibilité et conditions de partenariat</h3>

                    <Field label="Jours disponibles">
                        <PillMultiSelect options={availableDaysOptions} value={data.available_days} onToggle={(v) => toggleValue('available_days', v)} />
                    </Field>
                    <Field label="Horaires">
                        <PillMultiSelect options={scheduleOptions} value={data.schedule} onToggle={(v) => toggleValue('schedule', v)} />
                    </Field>
                    <Field label="Zone de service">
                        <PillMultiSelect options={serviceZoneOptions} value={data.service_zone} onToggle={(v) => toggleValue('service_zone', v)} />
                    </Field>
                    <Field label="Durée de mise à disposition">
                        <PillMultiSelect options={durationTypeOptions} value={data.duration_type} onToggle={(v) => toggleValue('duration_type', v)} />
                    </Field>
                    <Field label="Avec chauffeur">
                        <PillSelect options={withDriverOptions} value={data.with_driver} onChange={(v) => setData('with_driver', v)} />
                    </Field>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label="Montant / jour (FCFA)" error={errors.price_per_day}>
                            <input value={data.price_per_day} onChange={(e) => setData('price_per_day', e.target.value)} placeholder="Ex : 75 000" className="input" />
                        </Field>
                        <Field label="Montant / mission (FCFA)" error={errors.price_per_mission}>
                            <input value={data.price_per_mission} onChange={(e) => setData('price_per_mission', e.target.value)} placeholder="Ex : 250 000" className="input" />
                        </Field>
                    </div>
                </>
            )}

            {stepTitle === 'Documents' && (
                <>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">Documents à fournir</h3>
                    <p className="text-sm text-slate-500">Cochez les documents que vous pourrez transmettre à notre équipe.</p>
                    <div className="space-y-2">
                        {documentOptions.map((doc) => (
                            <label key={doc} className="flex items-start gap-2 text-sm text-slate-600">
                                <input
                                    type="checkbox"
                                    checked={data.documents_provided.includes(doc)}
                                    onChange={() => toggleValue('documents_provided', doc)}
                                    className="mt-1"
                                />
                                {doc}
                            </label>
                        ))}
                    </div>
                </>
            )}

            {stepTitle === 'Engagement' && (
                <>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">Engagement et déclaration</h3>
                    <p className="text-sm text-slate-600">
                        Je soussigné(e), certifie l'exactitude des informations fournies et déclare être habilité(e) à proposer
                        cet actif au référencement. J'autorise KEYNIS TRADING & LOGISTICS GROUP à examiner ma demande et à me
                        contacter dans le cadre de propositions de missions ou de partenariats.
                    </p>
                    <label className="flex items-start gap-2 text-sm font-semibold text-keynis-navy">
                        <input
                            type="checkbox"
                            checked={data.agreement}
                            onChange={(e) => setData('agreement', e.target.checked)}
                            required
                            className="mt-1"
                        />
                        J'accepte les conditions de référencement et la politique de confidentialité de KEYNIS GROUP.
                    </label>
                    {errors.agreement && <span className="block text-xs text-keynis-red">{errors.agreement}</span>}
                </>
            )}

            <StepNav
                step={step}
                isLast={step === proposeSteps.length - 1}
                onBack={() => setStep((s) => s - 1)}
                processing={processing}
                submitLabel="Proposer cet actif"
                nextDisabled={step === proposeSteps.length - 1 ? !data.agreement : !isStepValid(data, proposeSteps[step].required)}
            />
        </form>
    );
}

function PillSelect({ options, value, onChange }) {
    return (
        <div className="flex flex-wrap gap-2">
            {options.map((option) => (
                <button
                    key={option}
                    type="button"
                    onClick={() => onChange(option)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${value === option ? 'bg-keynis-navy text-white' : 'bg-keynis-gray text-slate-600'}`}
                >
                    {option}
                </button>
            ))}
        </div>
    );
}

function PillMultiSelect({ options, value, onToggle }) {
    return (
        <div className="flex flex-wrap gap-2">
            {options.map((option) => (
                <button
                    key={option}
                    type="button"
                    onClick={() => onToggle(option)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${value.includes(option) ? 'bg-keynis-navy text-white' : 'bg-keynis-gray text-slate-600'}`}
                >
                    {option}
                </button>
            ))}
        </div>
    );
}

function Field({ label, required, error, children }) {
    return (
        <label className="block">
            <span className="mb-1 block text-sm font-semibold text-keynis-navy">
                {label}
                {required && <span className="text-keynis-red"> *</span>}
            </span>
            {children}
            {error && <span className="mt-1 block text-xs text-keynis-red">{error}</span>}
        </label>
    );
}
