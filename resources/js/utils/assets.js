import { WHATSAPP_NUMBER } from '@/Layouts/SiteLayout';

function formatAmount(value) {
    const amount = Number(String(value).replace(/\s/g, ''));
    return Number.isFinite(amount) && amount > 0 ? amount.toLocaleString('fr-FR') : null;
}

/**
 * Tarif affichable d'un actif : prix/jour, sinon prix/mission, sinon prix indicatif libre.
 * Retourne null quand aucun tarif n'est renseigné (affiché « Sur devis »).
 */
export function assetPrice(asset) {
    const perDay = asset.price_per_day && formatAmount(asset.price_per_day);
    if (perDay) return { amount: `${perDay} FCFA`, unit: '/ jour' };

    const perMission = asset.price_per_mission && formatAmount(asset.price_per_mission);
    if (perMission) return { amount: `${perMission} FCFA`, unit: '/ mission' };

    return asset.indicative_price ? { amount: asset.indicative_price, unit: '' } : null;
}

export function whatsappLink(message) {
    return `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}
