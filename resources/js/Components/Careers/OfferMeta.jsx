import Icon from '@/Components/Site/Icon';

export function formatDate(date) {
    if (!date) return null;
    const [y, m, d] = date.slice(0, 10).split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Ligne d'informations clés d'une offre : contrat, lieu, date limite. */
export default function OfferMeta({ offer, className = '' }) {
    return (
        <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 ${className}`}>
            <span className="rounded-md bg-keynis-navy px-2.5 py-1 text-xs font-bold text-white">{offer.contract_type}</span>
            <span className="inline-flex items-center gap-1">
                <Icon name="pin" className="h-4 w-4 text-keynis-red" />
                {offer.location}
            </span>
            {offer.deadline && (
                <span className="inline-flex items-center gap-1">
                    <Icon name="clock" className="h-4 w-4 text-keynis-red" />
                    Jusqu'au {formatDate(offer.deadline)}
                </span>
            )}
        </div>
    );
}
