import React, { useState } from 'react';
import Seo from '../seo/Seo';
import { organizationSchema, breadcrumbSchema } from '../seo/schemas';
import { url } from '../seo/config';
import PageHero from '../components/PageHero';

const OFFICES = [
    ['Islamabad Office', 'Office# 2, Building# 1, Street# 1, Ali-Market, F-11/1, Islamabad'],
    ['Lahore Office', 'G-595 Central Park Housing Scheme, Ferozepur Road, Lahore'],
    ['Bahawalpur Office', 'Shop# 21, 22, Rohi Plaza, Airport Road, Bahawalpur'],
];

const CHANNELS = [
    ['tel:+923009358751', 'call', 'Call Us', '+92 300 9358751'],
    ['mailto:info@indigostsolar.com', 'mail', 'Email Us', 'info@indigostsolar.com'],
    ['https://wa.me/923009358751', 'chat', 'WhatsApp', '+92 300 9358751'],
];

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', inquiryType: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMsg('');
        try {
            const res = await fetch('/contact/message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (data.status) {
                setStatus('success');
                setForm({ name: '', email: '', inquiryType: '', message: '' });
            } else {
                setStatus('error');
                setErrorMsg(data.error || 'Something went wrong. Please try again.');
            }
        } catch {
            setStatus('error');
            setErrorMsg('Network error. Please check your connection and try again.');
        }
    };

    return (
        <div>
            <Seo
                title="Contact INDIGOST | Solar, BESS & EV Quotes in Pakistan"
                description="Request a solar, BESS (battery storage) or EV charging quote. Call or WhatsApp +92 300 9358751. Offices in Islamabad, Lahore and Bahawalpur."
                path="/contact"
                schema={[organizationSchema(), { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact INDIGOST Group', url: url('/contact'), inLanguage: 'en-PK' }, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])]}
            />
            <PageHero
                eyebrow="Get in touch"
                title="Connect with INDIGOST"
                text="Fueling Pakistan's green revolution. Reach out for EV Charging Stations, Solar & BESS Solutions, or Commercial Partnerships."
            />

            <div className="section">
                <div className="wrap">
                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-5">
                            <ul className="flex flex-col gap-3">
                                {CHANNELS.map(([href, icon, label, value]) => (
                                    <li key={label}>
                                        <a href={href} className="card flex items-center gap-4 !p-4 hover:border-primary">
                                            <span className="icon-tile"><span className="material-symbols-outlined" aria-hidden="true">{icon}</span></span>
                                            <span className="min-w-0">
                                                <span className="block font-semibold text-navy">{label}</span>
                                                <span className="block truncate text-sm">{value}</span>
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <ul className="card flex flex-col gap-5">
                                {OFFICES.map(([name, address]) => (
                                    <li key={name} className="flex gap-3">
                                        <span className="material-symbols-outlined text-secondary" aria-hidden="true">location_city</span>
                                        <div>
                                            <h2 className="text-base font-semibold">{name}</h2>
                                            <p className="mt-1 text-sm leading-relaxed">{address}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className="h-72 overflow-hidden rounded-2xl border border-line">
                                <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13274.31683416552!2d72.9926718501064!3d33.68112349141042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbeeb9e230873%3A0xc39cfbe468087795!2sF-11%2F1%20F%2011%2F1%20F-11%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1706280000000!5m2!1sen!2s"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="INDIGOST Islamabad Office"
                                    ></iframe>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 lg:col-span-7">
                            <div className="card !p-6 md:!p-10">
                                <h2 className="mb-2 text-2xl font-bold">Send us a message</h2>
                                <p className="mb-8 text-sm">We typically reply within 2 hours during business hours.</p>
                                {status === 'success' ? (
                                    <div role="status" className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-4xl text-secondary">check_circle</span>
                                        </div>
                                        <h3 className="text-xl font-bold">Inquiry Sent!</h3>
                                        <p className="max-w-xs text-sm">Thank you! We've received your message and sent a confirmation to your email. We'll reply within 2 hours.</p>
                                        <button onClick={() => setStatus('idle')} className="mt-2 text-sm font-bold text-secondary underline underline-offset-2">Send another inquiry</button>
                                    </div>
                                ) : (
                                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                                    <label className="flex flex-col w-full">
                                        <span className="field-label">Full Name</span>
                                        <div className="relative group">
                                            <input required name="name" value={form.name} onChange={handleChange} className="field" placeholder="e.g. Ahmed Khan" type="text" autoComplete="name" />
                                        </div>
                                    </label>
                                    <label className="flex flex-col w-full">
                                        <span className="field-label">Email Address</span>
                                        <div className="relative group">
                                            <input required name="email" value={form.email} onChange={handleChange} className="field" placeholder="e.g. ahmed@example.com" type="email" autoComplete="email" />
                                        </div>
                                    </label>
                                    <label className="flex flex-col w-full">
                                        <span className="field-label">Inquiry Type</span>
                                        <div className="relative group">
                                            <select required name="inquiryType" value={form.inquiryType} onChange={handleChange} className="field appearance-none pr-10">
                                                <option value="">Select a topic</option>
                                                <option value="ev-charging">EV Charging Installation</option>
                                                <option value="solar-residential">Home Solar Solutions</option>
                                                <option value="solar-commercial">Commercial Solar Projects</option>
                                                <option value="bess">Battery Energy Storage Systems (BESS)</option>
                                                <option value="dealership">Dealership Inquiry</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-indigo-400">
                                                <span className="material-symbols-outlined">expand_more</span>
                                            </div>
                                        </div>
                                    </label>
                                    <label className="flex flex-col w-full">
                                        <span className="field-label">Message</span>
                                        <textarea required name="message" value={form.message} onChange={handleChange} className="field resize-y" placeholder="Tell us about your requirements (Location, Load, etc.)" rows="4"></textarea>
                                    </label>
                                    {status === 'error' && (
                                        <div role="alert" className="flex items-center gap-2 text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm">
                                            <span className="material-symbols-outlined text-[18px]">error</span>
                                            {errorMsg}
                                        </div>
                                    )}
                                    <button disabled={status === 'loading'} className="btn btn-primary mt-2 w-full" type="submit">
                                        {status === 'loading' ? (
                                            <>
                                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                                <span>Sending...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Send Inquiry</span>
                                                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">send</span>
                                            </>
                                        )}
                                    </button>
                                </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
