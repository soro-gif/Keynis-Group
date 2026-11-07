import { motion } from 'motion/react';
import Photo from '@/Components/Site/Photo';

export default function PageHero({ eyebrow, title, description, image = 'port-aerial', imagePosition = 'center' }) {
    return (
        <div className="relative isolate overflow-hidden bg-keynis-navy-dark print:hidden">
            <Photo
                name={image}
                priority
                className="absolute inset-0 -z-20 h-full w-full object-cover"
                style={{ objectPosition: imagePosition }}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-keynis-navy-dark/95 via-keynis-navy-dark/85 to-keynis-navy-dark/75 lg:to-keynis-navy-dark/50" />

            <div className="site-container py-20 lg:py-28">
                {eyebrow && (
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="eyebrow-dark mb-4"
                    >
                        {eyebrow}
                    </motion.p>
                )}
                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl"
                >
                    {title}
                </motion.h1>
                {description && (
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.12 }}
                        className="mt-5 max-w-2xl text-lg text-slate-200"
                    >
                        {description}
                    </motion.p>
                )}
            </div>
        </div>
    );
}
