/**
 * Photo du site servie depuis public/images/site, en deux largeurs.
 * Sans `alt`, l'image est décorative et ignorée par les lecteurs d'écran.
 */
export default function Photo({ name, alt = '', priority = false, sizes = '100vw', ...props }) {
    return (
        <img
            src={`/images/site/${name}.webp`}
            srcSet={`/images/site/${name}-960.webp 960w, /images/site/${name}.webp 1920w`}
            sizes={sizes}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchpriority={priority ? 'high' : undefined}
            decoding="async"
            {...props}
        />
    );
}
