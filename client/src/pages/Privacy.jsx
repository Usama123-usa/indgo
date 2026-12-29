import React from 'react';
import Seo from '../seo/Seo';
import PageHero from '../components/PageHero';


const Privacy = () => {
    return (
        <>
            <Seo
                title="Privacy Policy | INDIGOST Group"
                description="Read INDIGOST Group's privacy policy to understand how we collect, use and protect your personal data."
                path="/privacy"
                noindex
                schema={[]}
            />
        <div>
            <PageHero title="Privacy Policy" />
            <div className="mx-auto w-full max-w-3xl px-5 py-12 leading-relaxed sm:px-6 lg:py-16">
                <div className="[&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
                    <p className="text-lg text-gray-600 mb-6">
                        Last updated: {new Date().getFullYear()}
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">1. Introduction</h2>
                    <p>
                        Welcome to Indigost Engineering. We respect your privacy and are committed to protecting your personal data.
                        This privacy policy will inform you as to how we look after your personal data when you visit our website
                        and tell you about your privacy rights.
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">2. Data We Collect</h2>
                    <p>
                        We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                        <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
                        <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
                    </ul>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">3. How We Use Your Data</h2>
                    <p>
                        We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    </p>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li>To provide the services you have requested (e.g., project consultations).</li>
                        <li>To manage our relationship with you.</li>
                        <li>To improve our website and services.</li>
                    </ul>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">4. Data Security</h2>
                    <p>
                        We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">5. Contact Us</h2>
                    <p>
                        If you have any questions about this privacy policy or our privacy practices, please contact us at: <br />
                        <strong>Email:</strong> info@indigostsolar.com <br />
                        <strong>Address:</strong> Office # 203, 2nd Floor, Al-Hafeez Heights, Gulberg III, Lahore, Pakistan.
                    </p>
                </div>
            </div>
        </div>
        </>
    );
};

export default Privacy;
