import Icon from '@/Components/Site/Icon';

/** Visuel neutre pour les fiches sans photo : jamais l'image d'un autre produit. */
export default function MediaPlaceholder({ label = 'Photo à venir', icon = 'box' }) {
    return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-keynis-gray text-slate-500">
            <Icon name={icon} className="h-8 w-8" />
            <span className="text-xs font-semibold">{label}</span>
        </div>
    );
}
