import { useState } from 'react';
import { Link } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';
import MediaPlaceholder from '@/Components/Site/MediaPlaceholder';
import { firstImage, mediaUrl } from '@/utils/media';
import { assetPrice, whatsappLink } from '@/utils/assets';

export default function AssetShow({ asset, related }) {
    const photos = (asset.photos ?? []).map(mediaUrl);
    const [active, setActive] = useState(0);
    const price = assetPrice(asset);
    const reference = `ACT-${String(asset.id).padStart(6, '0')}`;

    const specs = [
        ['Marque', asset.brand],
        ['Modèle', asset.model],
        ['Année', asset.year],
        ['Immatriculation', asset.registration],
        ['Couleur', asset.color],
        ['Capacité / places', asset.capacity],
        ['Kilométrage', asset.mileage],
        ['État général', asset.condition],
        ['Transmission', asset.transmission],
        ['Motorisation', asset.engine],
        ['Climatisation', asset.air_conditioning],
        ['Localisation', asset.location],
        ['Disponibilité', asset.availability],
        ["Zone d'intervention", asset.intervention_zone],
        ['Conducteur disponible', asset.driver_available],
    ].filter(([, value]) => Boolean(value));

    const conditions = [
        ['Jours disponibles', asset.available_days],
        ['Horaires', asset.schedule],
        ['Zone de service', asset.service_zone],
        ['Durée de mise à disposition', asset.duration_type],
    ].filter(([, value]) => Array.isArray(value) && value.length > 0);

    const equipment = (asset.equipment ?? '').split(/[,;]/).map((e) => e.trim()).filter(Boolean);
    const highlights = [asset.year, asset.category?.name, asset.engine, asset.transmission].filter(Boolean);

    return (
        <SiteLayout
            title={asset.name}
            description={asset.description || `${asset.name} — actif proposé à la location via Keynis Trading & Logistics Group.`}
        >
            <section className="site-container py-10 lg:py-14">
                <nav aria-label="Fil d'Ariane" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                    <Link href="/actifs" className="hover:text-keynis-navy">Location & Actifs</Link>
                    {asset.category && (
                        <>
                            <span aria-hidden="true">/</span>
                            <Link href={`/actifs?family=${asset.category.family}`} className="hover:text-keynis-navy">
                                {asset.category.name}
                            </Link>
                        </>
                    )}
                    <span aria-hidden="true">/</span>
                    <span className="truncate font-semibold text-keynis-red" aria-current="page">{asset.name}</span>
                </nav>

                <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
                    <div className="lg:col-span-3">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-keynis-gray">
                            {photos.length > 0 ? (
                                <img
                                    src={photos[active]}
                                    alt={`${asset.name} — photo ${active + 1}`}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0"><MediaPlaceholder /></div>
                            )}
                            <span className="absolute -left-11 top-6 w-44 -rotate-45 bg-keynis-red py-1 text-center text-xs font-bold uppercase tracking-wide text-white shadow-md">
                                Disponible
                            </span>
                            {photos.length > 1 && (
                                <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                                    {active + 1}/{photos.length}
                                </span>
                            )}
                        </div>

                        {photos.length > 1 && (
                            <div className="mt-3 flex flex-wrap gap-3">
                                {photos.map((src, i) => (
                                    <button
                                        key={src}
                                        type="button"
                                        onClick={() => setActive(i)}
                                        aria-label={`Afficher la photo ${i + 1}`}
                                        aria-pressed={active === i}
                                        className={`h-20 w-24 overflow-hidden rounded-lg border-2 transition-colors ${active === i ? 'border-keynis-red' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                    >
                                        <img src={src} alt="" className="h-full w-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <aside className="lg:col-span-2">
                        <h1 className="text-2xl font-bold leading-tight text-keynis-navy sm:text-3xl">{asset.name}</h1>
                        {highlights.length > 0 && (
                            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
                                {highlights.map((h, i) => (
                                    <span key={h} className="inline-flex items-center gap-2">
                                        {i > 0 && <span className="h-1 w-1 rounded-full bg-keynis-red" aria-hidden="true" />}
                                        {h}
                                    </span>
                                ))}
                            </p>
                        )}

                        <p className="mt-5 border-t border-slate-200 pt-5 text-3xl font-extrabold text-keynis-red">
                            {price ? (
                                <>
                                    {price.amount}
                                    {price.unit && <span className="ml-1 text-base font-semibold text-slate-500">{price.unit}</span>}
                                </>
                            ) : (
                                'Sur devis'
                            )}
                        </p>
                        {asset.with_driver && (
                            <p className="mt-1 text-sm text-slate-600">Avec chauffeur : {asset.with_driver}</p>
                        )}

                        {specs.length > 0 && (
                            <dl className="mt-6 divide-y divide-slate-200 rounded-2xl bg-keynis-gray px-5 text-sm">
                                {specs.map(([label, value]) => (
                                    <div key={label} className="grid grid-cols-2 gap-4 py-2.5">
                                        <dt className="font-semibold text-keynis-navy">{label}</dt>
                                        <dd className="text-slate-600">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}

                        <div className="mt-6 space-y-3">
                            <Link
                                href={`/actifs/${asset.id}/demande`}
                                className="flex min-h-[48px] items-center justify-center rounded-full bg-keynis-red px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-keynis-red-dark"
                            >
                                Demander cet actif
                            </Link>
                            <a
                                href={whatsappLink(`Bonjour Keynis, je suis intéressé(e) par « ${asset.name} » (réf. ${reference}).`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-[48px] items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                            >
                                Écrire sur WhatsApp
                            </a>
                        </div>
                        <p className="mt-4 text-center text-xs text-slate-500">Référence de l'annonce : {reference}</p>
                    </aside>
                </div>

                <div className="mt-14 grid gap-10 lg:grid-cols-5">
                    <div className="space-y-10 lg:col-span-3">
                        {asset.description && (
                            <div>
                                <h2 className="text-xl font-bold text-keynis-navy">Description</h2>
                                <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600">{asset.description}</p>
                            </div>
                        )}

                        {equipment.length > 0 && (
                            <div>
                                <h2 className="text-xl font-bold text-keynis-navy">Équipements</h2>
                                <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-3">
                                    {equipment.map((item) => (
                                        <li key={item} className="flex items-center gap-2">
                                            <Icon name="check" className="h-4 w-4 flex-shrink-0 text-keynis-red" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {conditions.length > 0 && (
                        <div className="rounded-2xl border border-slate-200 p-6 lg:col-span-2">
                            <h2 className="text-sm font-bold uppercase tracking-wide text-keynis-navy">Conditions de partenariat</h2>
                            <dl className="mt-4 space-y-4 text-sm">
                                {conditions.map(([label, value]) => (
                                    <div key={label}>
                                        <dt className="font-semibold text-keynis-navy">{label}</dt>
                                        <dd className="mt-1.5 flex flex-wrap gap-2">
                                            {value.map((v) => (
                                                <span key={v} className="rounded-full bg-keynis-gray px-3 py-1 text-slate-600">{v}</span>
                                            ))}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    )}
                </div>

                {related?.length > 0 && (
                    <div className="mt-16">
                        <h2 className="text-2xl font-bold text-keynis-navy">Actifs similaires</h2>
                        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {related.map((r) => {
                                const relatedPrice = assetPrice(r);
                                return (
                                    <Link
                                        key={r.id}
                                        href={`/actifs/${r.id}`}
                                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        <div className="relative aspect-[4/3] bg-keynis-gray">
                                            {firstImage(r.photos) ? (
                                                <img src={firstImage(r.photos)} alt={r.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                                            ) : (
                                                <div className="absolute inset-0"><MediaPlaceholder /></div>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <p className="truncate font-bold text-keynis-navy" title={r.name}>{r.name}</p>
                                            <p className="mt-1 text-sm font-extrabold text-keynis-red">
                                                {relatedPrice ? `${relatedPrice.amount} ${relatedPrice.unit}` : 'Sur devis'}
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </section>
        </SiteLayout>
    );
}
