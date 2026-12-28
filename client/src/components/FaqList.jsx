import React from 'react';

// Native <details> keeps every answer in the HTML, so search engines and AI crawlers can read it without JavaScript.
const FaqList = ({ items, heading = 'Frequently asked questions', id }) => (
    <section id={id} className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-indigo text-center mb-10">{heading}</h2>
            <div className="space-y-3">
                {items.map((f) => (
                    <details key={f.q} className="group rounded-2xl border border-indigo-100 bg-background-light/60 px-6 py-4 open:bg-white open:shadow-sm">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-deep-indigo">
                            <h3 className="text-base md:text-lg font-bold">{f.q}</h3>
                            <span className="material-symbols-outlined shrink-0 text-primary transition-transform group-open:rotate-180">expand_more</span>
                        </summary>
                        <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
                    </details>
                ))}
            </div>
        </div>
    </section>
);

export default FaqList;
