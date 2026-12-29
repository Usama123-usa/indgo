import React from 'react';
import Seo from '../seo/Seo';
import PageHero from '../components/PageHero';


const Terms = () => {
    return (
        <>
            <Seo
                title="Terms & Conditions | INDIGOST Group"
                description="Review the terms and conditions governing your use of INDIGOST Group's website and services under the laws of Pakistan."
                path="/terms"
                noindex
                schema={[]}
            />
        <div>
            <PageHero title="Terms & Conditions" />
            <div className="mx-auto w-full max-w-3xl px-5 py-12 leading-relaxed sm:px-6 lg:py-16">
                <div className="[&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
                    <p className="text-lg text-gray-600 mb-6">
                        Last updated: {new Date().getFullYear()}
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">1. Agreement to Terms</h2>
                    <p>
                        These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and Indigost Engineering (“we,” “us” or “our”), concerning your access to and use of the website.
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">2. Intellectual Property Rights</h2>
                    <p>
                        Unless otherwise indicated, the Site and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by Indigost Engineering, its licensors, or other providers of such material and are protected by copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">3. User Representations</h2>
                    <p>
                        By using the Site, you represent and warrant that: (1) you have the legal capacity and you agree to comply with these Terms of Use; (2) you are not a minor in the jurisdiction in which you reside; (3) you will not access the Site through automated or non-human means, whether through a bot, script or otherwise.
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">4. Limitation of Liability</h2>
                    <p>
                        In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site.
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">5. Governing Law</h2>
                    <p>
                        These conditions are governed by and construed in accordance with the laws of Pakistan, and the application of the United Nations Convention of Contracts for the International Sale of Goods is expressly excluded.
                    </p>

                    <h2 className="mb-3 mt-10 text-xl font-bold first:mt-0">6. Contact Us</h2>
                    <p>
                        In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:<br />
                        <strong>Indigost Engineering</strong><br />
                        Lahore, Pakistan
                    </p>
                </div>
            </div>
        </div>
        </>
    );
};

export default Terms;
