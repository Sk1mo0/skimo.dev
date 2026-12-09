export const fadeInVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const fadeInVariantRight = {
    hidden: { opacity: 0, x: typeof window !== 'undefined' && window.innerWidth < 768 ? 19 : 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export const fadeInVariantLeft = {
    hidden: { opacity: 0, x: typeof window !== 'undefined' && window.innerWidth < 768 ? -19 : -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};
