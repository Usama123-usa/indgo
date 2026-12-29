import React from 'react';

// Native <details> keeps every answer in the HTML, so search engines and AI crawlers can read it without JavaScript.
const FaqList = ({ items, heading = 'Frequently asked questions', id }) => (
    <section id={id} className="section bg-white">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-6">
            <h2 className="h2 mb-10 text-center">{heading}</h2>
            <div className="space-y-3">
                {items.map((f) => (
                    <details key={f.q} className="group rounded-xl border border-line bg-background-light px-5 py-4 open:bg-white open:shadow-card">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-deep-indigo">
                            <h3 className="text-base font-semibold">{f.q}</h3>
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
