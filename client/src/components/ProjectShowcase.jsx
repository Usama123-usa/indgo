import React from 'react';
import { Link } from 'react-router-dom';

const ProjectShowcase = () => (
    <section className="section bg-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
                <h2 className="h2">Industrial solar &amp; storage projects across Pakistan</h2>
                <p className="lead mt-5">Our experienced engineers and project teams shape every installation with expertise.</p>
                <p className="mt-8 font-display text-5xl font-bold text-primary">2.3 MWp+</p>
                <p className="mt-2 font-medium">Single industrial PV plant</p>
                <Link to="/projects" className="btn btn-outline mt-8 w-full sm:w-auto">View Projects</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <img src="/images/HSP_3601.webp" alt="Presidential site inspection" loading="lazy" decoding="async" className="col-span-2 aspect-[16/9] w-full rounded-2xl object-cover" />
                <img src="/images/HSP_3426.webp" alt="BESS solar integration assembly" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                <img src="/images/HSP_3429.webp" alt="Primary power bus" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            </div>
        </div>
    </section>
);

export default ProjectShowcase;
