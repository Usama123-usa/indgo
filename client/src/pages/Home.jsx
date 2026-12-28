import React from 'react';
import Seo from '../seo/Seo';
import { organizationSchema, websiteSchema, webPageSchema, faqSchema } from '../seo/schemas';
import { HOME_FAQS } from '../seo/cities';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import ServiceSections from '../components/ServiceSections';
import Features from '../components/Features';
import Vision from '../components/Vision';
import ServicesShowcase from '../components/ServicesShowcase';
import DifferenceRow from '../components/DifferenceRow';
import ProjectShowcase from '../components/ProjectShowcase';
import AreasServed from '../components/AreasServed';
import FaqList from '../components/FaqList';

const Home = () => {
    return (
        <>
            <Seo
                title="INDIGOST Group | Leading EV, Solar & BESS Solutions in Pakistan"
                description="INDIGOST Group: leading EV charging, solar and BESS (battery energy storage) solutions in Pakistan. 240kW fast chargers, industrial solar EPC, projects in Lahore, Islamabad, Multan & Bahawalpur."
                path="/"
                schema={[organizationSchema(), websiteSchema(), webPageSchema({ name: 'INDIGOST Group', description: 'Solar, battery storage and EV charging in Pakistan', path: '/' }), faqSchema(HOME_FAQS)]}
            />
            <Hero />
            <Marquee />
            <div className="cv-auto"><ServiceSections /></div>
            <div className="cv-auto"><Features /></div>
            <div className="cv-auto"><ServicesShowcase /></div>
            <div className="cv-auto"><DifferenceRow /></div>
            <div className="cv-auto"><ProjectShowcase /></div>
            <div className="cv-auto"><Vision /></div>
            <div className="cv-auto"><AreasServed /></div>
            <div className="cv-auto"><FaqList items={HOME_FAQS} heading="INDIGOST Group: frequently asked questions" /></div>
        </>
    );
};

export default Home;
