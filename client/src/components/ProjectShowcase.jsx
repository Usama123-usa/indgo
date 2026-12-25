import React from 'react';

const ProjectShowcase = () => {
    return (
        <section className="pb-20 lg:pb-24 bg-white">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="rounded-3xl bg-background-light border border-indigo-100 p-8 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div className="flex flex-col gap-6 lg:pl-4">
                        <h2 className="text-3xl lg:text-4xl font-display font-bold text-deep-indigo leading-tight max-w-sm">
                            Industrial solar &amp; storage projects across Pakistan
                        </h2>
                        <p className="border-l-4 border-accent pl-4 text-sm text-gray-600 max-w-xs">
                            Our experienced engineers and project teams shape every installation with expertise.
                        </p>
                        <div>
                            <p className="text-6xl font-display font-bold text-deep-indigo">2.3 MWp+</p>
                            <p className="text-gray-700 mt-2">Single industrial PV plant</p>
                        </div>
                    </div>

                    <div className="relative h-[380px] lg:h-[400px]">
                        <div className="absolute left-0 top-0 w-[58%] h-[88%] rounded-2xl overflow-hidden">
                            <img src="/images/HSP_3426.webp" alt="BESS solar integration assembly" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                            <div className="absolute left-3 bottom-3 bg-white rounded-xl shadow-lg px-3 py-2 flex items-center gap-2">
                                <span className="text-2xl font-bold text-deep-indigo">4.9</span>
                                <div>
                                    <div className="flex text-amber-400 text-xs leading-none">★★★★★</div>
                                    <p className="text-[10px] text-gray-500 mt-0.5">Customer satisfaction</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute right-0 top-0 w-[38%] h-[34%] rounded-2xl overflow-hidden">
                            <img src="/images/HSP_3429.webp" alt="Primary power bus" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute right-0 bottom-0 w-[46%] h-[62%] rounded-2xl overflow-hidden border-4 border-background-light">
                            <img src="/images/HSP_3601.webp" alt="Presidential site inspection" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectShowcase;
