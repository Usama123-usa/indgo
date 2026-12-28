// Content for the city landing pages. Every project listed here exists on the Projects page.
// Service-area statements for cities without a delivered project are flagged `served: 'on-request'`.

export const CITIES = [
    {
        slug: 'lahore',
        name: 'Lahore',
        region: 'Punjab',
        utility: 'LESCO',
        office: 'Our Lahore office is at G-595 Central Park Housing Scheme, Ferozepur Road.',
        headline: 'Solar, BESS & EV Charging in Lahore',
        intro:
            'Lahore\'s factories, hospitals and cold-storage operators face high daytime power bills and frequent outages. INDIGOST Group designs, builds and commissions industrial and commercial solar plants, battery storage and EV charging for businesses in Lahore, with an office on Ferozepur Road, Lahore.',
        projects: [
            { name: '1.47MW Solar PV Plant – Naveena Denim Ltd', detail: 'Industrial solar plant for a denim manufacturer, Lahore' },
            { name: '500kW Solar PV Plant – UNICEF, EPI Warehouse Manga Mandi', detail: 'Vaccine cold-chain warehouse, Manga Mandi, Lahore' },
            { name: '120 kW Solar Power Plant – Shahzada Cold Storage', detail: 'Cold storage facility, Kasur (about 55 km from Lahore)' },
        ],
        extra:
            'Drivers travelling between Lahore and Islamabad can also use our operational 240kW DC fast chargers on the M-2 Motorway at the Sial, Kallar Kahar and Chakri service areas.',
        faqs: [
            { q: 'Does INDIGOST install solar systems in Lahore?', a: 'Yes. INDIGOST Group has an office on Ferozepur Road, Lahore, and has delivered a 1.47MW solar PV plant for Naveena Denim Ltd and a 500kW solar PV plant for UNICEF at the EPI Warehouse in Manga Mandi, Lahore.' },
            { q: 'What solar services does INDIGOST offer in Lahore?', a: 'We provide the full EPC scope: feasibility assessment, system design, procurement, installation, testing and commissioning, plus operation and maintenance.' },
            { q: 'Can I add battery storage to a solar system in Lahore?', a: 'Yes. INDIGOST integrates Huawei battery energy storage systems (BESS) with solar PV plants. Contact our Lahore team to discuss storage sizing for your site.' },
        ],
        near: ['islamabad', 'bahawalpur', 'multan'],
    },
    {
        slug: 'islamabad',
        name: 'Islamabad',
        region: 'Islamabad Capital Territory',
        utility: 'IESCO',
        office: 'Our Islamabad office is at Ali-Market, F-11/1.',
        headline: 'Solar, BESS & EV Charging in Islamabad',
        intro:
            'INDIGOST Group builds solar power plants, battery storage and EV charging infrastructure for institutions, industry and businesses in Islamabad. Our Islamabad office is in F-11/1, and we have delivered a 1MW solar plant in the capital.',
        projects: [
            { name: '1MW Solar PV Plant – UNICEF, FDI Islamabad', detail: 'Megawatt-scale solar plant, Islamabad' },
            { name: '2MW Solar PV Plant – PAF (MES), Kamra Cantt', detail: 'Attock district, about 70 km from Islamabad' },
            { name: 'M-2 Motorway – Chakri Rest Area', detail: '240kW DC fast-charging hub at the Islamabad end of the M-2' },
        ],
        extra:
            'EV drivers heading out of Islamabad can charge at our 240kW DC fast chargers on the M-2 Motorway at Chakri, Kallar Kahar and Sial service areas.',
        faqs: [
            { q: 'Does INDIGOST have an office in Islamabad?', a: 'Yes. INDIGOST Group has an Islamabad office at Office# 2, Building# 1, Street# 1, Ali-Market, F-11/1, Islamabad.' },
            { q: 'What solar projects has INDIGOST completed near Islamabad?', a: 'INDIGOST delivered a 1MW solar PV plant for UNICEF at FDI Islamabad and a 2MW solar PV plant for PAF (MES) at Kamra Cantt in Attock district.' },
            { q: 'Where can I fast-charge an EV near Islamabad?', a: 'INDIGOST operates 240kW DC fast chargers on the M-2 Motorway at Chakri, Kallar Kahar and Sial service areas. Chakri is the closest to Islamabad.' },
        ],
        near: ['rawalpindi', 'lahore', 'swat'],
    },
    {
        slug: 'rawalpindi',
        name: 'Rawalpindi',
        region: 'Punjab',
        utility: 'IESCO',
        office: 'Our nearest office is in Islamabad, F-11/1.',
        headline: 'Solar, BESS & EV Charging in Rawalpindi',
        intro:
            'Businesses, hospitals and institutions in Rawalpindi can work with INDIGOST Group for solar PV plants, battery storage and EV charging. Our nearest office is in Islamabad, and we use the same EPC process on every project.',
        projects: [
            { name: '1MW Solar PV Plant – UNICEF, FDI Islamabad', detail: 'Megawatt-scale solar plant in the twin-city region' },
            { name: '2MW Solar PV Plant – PAF (MES), Kamra Cantt', detail: 'Large institutional solar plant, Attock district' },
            { name: 'M-2 Motorway – Chakri Rest Area', detail: '240kW DC fast-charging hub, Chakri (Rawalpindi district)' },
        ],
        extra:
            'Chakri, where our 240kW EV fast-charging hub is installed on the M-2 Motorway, is in Rawalpindi district.',
        served: 'on-request',
        faqs: [
            { q: 'Does INDIGOST work in Rawalpindi?', a: 'INDIGOST takes projects across Pakistan. The nearest office is in Islamabad, F-11/1, and the team can arrange a site survey for your Rawalpindi premises. INDIGOST has not yet listed a solar project inside Rawalpindi city; its Chakri EV hub is in Rawalpindi district.' },
            { q: 'Is there an INDIGOST EV charging station near Rawalpindi?', a: 'Yes. INDIGOST\'s 240kW DC fast-charging hub at Chakri service area on the M-2 Motorway is in Rawalpindi district.' },
        ],
        near: ['islamabad', 'lahore', 'swat'],
    },
    {
        slug: 'bahawalpur',
        name: 'Bahawalpur',
        region: 'Punjab',
        utility: 'MEPCO',
        office: 'Our Bahawalpur office is at Shop# 21, 22, Rohi Plaza, Airport Road.',
        headline: 'Solar, BESS & EV Charging in Bahawalpur',
        intro:
            'INDIGOST Group has a dedicated office in Bahawalpur on Airport Road, so customers in southern Punjab have a local point of contact. We build solar PV plants, battery storage and EV charging for industry, institutions and commercial users.',
        projects: [
            { name: '50kWp Solar Power Plant – Drug Testing Laboratory', detail: 'Drug testing laboratory, Bahawalpur' },
            { name: '500kW Solar PV Plant – Ahbab Oil Industries', detail: 'Industrial plant, Lodhran (southern Punjab)' },
            { name: '750kW Solar PV Plant – Alkaram Oil Industries', detail: 'Industrial plant, Multan' },
        ],
        extra: '',
        faqs: [
            { q: 'Does INDIGOST have an office in Bahawalpur?', a: 'Yes. INDIGOST Group has a Bahawalpur office at Shop# 21, 22, Rohi Plaza, Airport Road, Bahawalpur.' },
            { q: 'What solar projects has INDIGOST done in Bahawalpur?', a: 'INDIGOST built a 50kWp solar power plant for the Drug Testing Laboratory in Bahawalpur, and has delivered larger industrial plants nearby in Lodhran and Multan.' },
        ],
        near: ['multan', 'lahore', 'karachi'],
    },
    {
        slug: 'multan',
        name: 'Multan',
        region: 'Punjab',
        utility: 'MEPCO',
        office: 'Our nearest office is in Bahawalpur, Airport Road.',
        headline: 'Solar, BESS & EV Charging in Multan',
        intro:
            'INDIGOST Group has delivered three solar plants in Multan, with a combined 1.78MW for a flour mill, an oil-industries plant and a children\'s hospital.',
        projects: [
            { name: '750kW Solar PV Plant – Alkaram Oil Industries', detail: 'Industrial solar plant, Multan' },
            { name: '580kW Solar Power Plant – Al Jehan Flour Mills', detail: 'Flour mill solar plant, Multan' },
            { name: '450kW Solar Power Plant – Children Hospital', detail: 'Hospital solar plant, Multan' },
        ],
        extra: '',
        faqs: [
            { q: 'How many solar plants has INDIGOST built in Multan?', a: 'INDIGOST has delivered three solar plants in Multan: 750kW for Alkaram Oil Industries, 580kW for Al Jehan Flour Mills and 450kW for Children Hospital, a combined 1.78MW.' },
            { q: 'Which INDIGOST office is closest to Multan?', a: 'The nearest INDIGOST office to Multan is in Bahawalpur, Airport Road.' },
        ],
        near: ['bahawalpur', 'lahore', 'karachi'],
    },
    {
        slug: 'karachi',
        name: 'Karachi',
        region: 'Sindh',
        utility: 'K-Electric',
        office: 'Our offices are in Islamabad, Lahore and Bahawalpur.',
        headline: 'Solar, BESS & EV Charging in Karachi',
        intro:
            'INDIGOST Group is delivering a 250kWp solar PV plant with 215kWh of Huawei battery storage for UNICEF at the EPI Warehouse in Karachi, and has built hospital solar plants elsewhere in Sindh. We bring the same EPC process to industrial and commercial customers in Karachi.',
        projects: [
            { name: '250kWp Solar PV Plant + 215kWh BESS – UNICEF, EPI Warehouse Karachi', detail: 'Solar plus battery storage for a vaccine cold-chain warehouse (in process)' },
            { name: '1MW Solar Power Plant – Indus Hospital', detail: 'Hospital solar plant, Badin, Sindh' },
            { name: '517 kW Solar Power Plant – MS DHQ Tando M Khan', detail: 'District hospital solar plant, Sindh' },
        ],
        extra: '',
        faqs: [
            { q: 'Does INDIGOST work in Karachi?', a: 'Yes. INDIGOST is delivering a 250kWp solar PV plant with 215kWh Huawei battery storage for UNICEF at the EPI Warehouse in Karachi, and has built solar plants for hospitals elsewhere in Sindh.' },
            { q: 'Does INDIGOST install battery storage in Karachi?', a: 'Yes. The Karachi EPI Warehouse project integrates Huawei LUNA2000 battery energy storage with solar PV.' },
        ],
        near: ['multan', 'bahawalpur', 'lahore'],
    },
    {
        slug: 'swat',
        name: 'Swat',
        region: 'Khyber Pakhtunkhwa',
        utility: 'PESCO',
        office: 'Our nearest office is in Islamabad, F-11/1.',
        headline: 'Solar, BESS & EV Charging in Swat',
        intro:
            'Hotels, hospitals, businesses and institutions in Swat and the wider Khyber Pakhtunkhwa region can request solar PV, battery storage and EV charging projects from INDIGOST Group. Contact our Islamabad office to discuss your site.',
        projects: [
            { name: '1MW Solar PV Plant – UNICEF, FDI Islamabad', detail: 'Megawatt-scale solar plant in Islamabad' },
            { name: '2MW Solar PV Plant – PAF (MES), Kamra Cantt', detail: 'Large institutional solar plant, Attock district' },
            { name: '100kWp Solar PV Plant + 107kWh BESS – UNICEF, DHQ Dera Murad', detail: 'Solar plus battery storage for a district hospital' },
        ],
        extra:
            'Solar and battery storage suit remote and hilly locations where grid supply is less dependable. Every site is surveyed first so that the design suits local conditions such as temperature range, shading and roof or ground access.',
        served: 'on-request',
        faqs: [
            { q: 'Can INDIGOST install solar in Swat?', a: 'INDIGOST takes projects across Pakistan. The nearest office is in Islamabad, F-11/1. Contact the team to discuss your site; INDIGOST has not yet listed a project in Swat.' },
            { q: 'Has INDIGOST completed projects in Khyber Pakhtunkhwa?', a: 'The projects listed on this site are in Punjab, Sindh, Balochistan and Islamabad. For Swat and other Khyber Pakhtunkhwa locations, please contact the team for current availability.' },
        ],
        near: ['islamabad', 'rawalpindi', 'lahore'],
    },
];

export const getCity = (slug) => CITIES.find((c) => c.slug === slug);

export const BESS_FAQ = {
    q: 'What is BESS and why add it to solar?',
    a: 'BESS (battery energy storage system) stores solar power for use at night, during load-shedding and at peak tariff hours. INDIGOST designs solar + BESS systems using Huawei LUNA2000 batteries, for example 107kWh of storage with a 100kWp plant for UNICEF at DHQ Dera Murad.',
};

export const HOME_FAQS = [
    {
        q: 'What does INDIGOST Group do?',
        a: 'INDIGOST Group (Indigost Engineering Pvt Ltd) is a Pakistani engineering company that designs, builds and commissions industrial and commercial solar PV plants, battery energy storage systems (BESS) and ultra-fast EV charging stations.',
    },
    {
        q: 'Which cities in Pakistan does INDIGOST serve?',
        a: 'INDIGOST has offices in Islamabad, Lahore and Bahawalpur and has delivered projects in Lahore, Islamabad, Multan, Bahawalpur, Lodhran, Kasur and across Sindh and Balochistan, with a Karachi project in progress. Customers in Rawalpindi and Swat can reach the Islamabad office.',
    },
    {
        q: 'Where are INDIGOST EV fast chargers located?',
        a: 'INDIGOST operates 240kW DC ultra-fast EV chargers on the M-2 Motorway at the Sial, Kallar Kahar and Chakri service areas, on the Lahore–Islamabad route.',
    },
    BESS_FAQ,
    {
        q: 'Does INDIGOST install battery storage with solar?',
        a: 'Yes. INDIGOST integrates Huawei battery energy storage systems with solar PV, for example a 100kWp solar plant with 107kWh of storage for UNICEF at DHQ Dera Murad, Nasirabad.',
    },
    {
        q: 'How large are the solar plants INDIGOST builds?',
        a: 'Delivered plants range from 50kWp to 2MW, including a 2MW plant for PAF (MES) at Kamra Cantt, a 1.47MW plant for Naveena Denim in Lahore and a 1MW plant for UNICEF in Islamabad.',
    },
    {
        q: 'How do I get a quote from INDIGOST?',
        a: 'Send an inquiry through the contact page or call or WhatsApp +92 300 9358751, or email info@indigostsolar.com. The team will review your requirement and contact you.',
    },
];
