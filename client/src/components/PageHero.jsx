import React from 'react';

// Shared page header: every inner page opens the same way (navy band, optional real site photo).
const PageHero = ({ eyebrow, title, text, image, children, top }) => (
    <section className="relative isolate overflow-hidden bg-navy text-white">
        {image && (
            <>
                <img src={image} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
            </>
        )}
        <div className="wrap py-16 lg:py-24">
            {top}
            {eyebrow && <span className="eyebrow !text-lime">{eyebrow}</span>}
            <h1 className="h1 max-w-3xl !text-white">{title}</h1>
            {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-indigo-100 lg:text-lg">{text}</p>}
            {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
    </section>
);

export default PageHero;
