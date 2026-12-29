import React from 'react';

// Shared closing call-to-action, identical on every page that uses it.
const CtaBand = ({ title, text, children }) => (
    <section className="section bg-white">
        <div className="wrap">
            <div className="flex flex-col gap-8 rounded-2xl bg-navy p-8 text-white md:flex-row md:items-center md:justify-between lg:p-12">
                <div className="max-w-2xl">
                    <h2 className="h2 !text-white">{title}</h2>
                    <p className="mt-3 leading-relaxed text-indigo-100">{text}</p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">{children}</div>
            </div>
        </div>
    </section>
);

export default CtaBand;
