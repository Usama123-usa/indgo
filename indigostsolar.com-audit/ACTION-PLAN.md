# Action Plan: indigostsolar.com (Pakistan SEO / AEO / GEO)

## Phase 1: Go live (this week)
1. **Fix DNS (client).** In GoDaddy DNS, delete the two apex `A` records `13.248.243.5` and `76.223.105.230`. Keep Vercel's `216.198.79.1`. Do not touch MX, TXT or autodiscover records (email depends on them). Then re-check `indigostsolar.com` in Vercel.
2. **Deploy the SEO build (dev).** Push to GitHub; Vercel rebuilds (`npm run vercel-build`). Confirm: `/solar-company-lahore` returns 200, `/xyz` returns 404, `/about_us.html` 301s to `/about`, `view-source:` shows the H1 and JSON-LD.
3. **Search Console + Bing Webmaster (client).** Add the domain property, verify via DNS, submit `https://www.indigostsolar.com/sitemap.xml`, request indexing for Home, the three office-city pages and `/find-station`.
4. **Check the rich results** with Google's Rich Results Test on Home (FAQ, Organization) and one city page.

## Phase 2: Local trust (weeks 2 to 4)
5. **Google Business Profile** for each office (Islamabad F-11/1, Lahore, Bahawalpur). Category: Solar energy contractor / Electrical contractor. Use the exact NAP used on the site. Add photos of real projects.
6. **Decide the one Lahore address** and use it everywhere (site, GBP, LinkedIn, directories).
7. **Citations:** ENF Solar, LinkedIn (complete the About section with the same description), Facebook/Instagram bios linking to the right pages, Pakistan business directories, UN Global Compact profile.
8. **Reviews:** ask UNICEF programme contacts, hospitals and factory clients for a Google review or a written testimonial they approve. Never publish invented ones.
9. Align the "2 hours" wording on the Contact page with the email ("shortly").

## Phase 3: Content that earns citations (month 2)
10. Publish 4 to 6 evidence-led guides (each with author, date, real numbers):
    * "How much does a 1MW commercial solar plant cost in Pakistan?"
    * "Solar plus BESS for hospitals and cold chain: UNICEF case study" (with permission)
    * "Charging an EV on the M-2 Motorway: stations, speeds, tips"
    * "Net metering for commercial solar in Pakistan: step by step"
11. One case-study page per flagship project (UNICEF EPI Karachi, PAF Kamra 2MW, Naveena Denim 1.47MW, M-2 hubs) with a photo, capacity, timeline and equipment.
12. Add Roman-Urdu/Urdu summaries only after English pages rank.

## Phase 4: Authority and measurement (ongoing)
13. Link building: press coverage of the M-2 charging inauguration, supplier pages (Huawei partner listing), industry associations, university/NGO partner pages.
14. Track monthly: impressions/clicks for "solar company <city>", branded searches, indexed pages, GBP calls, and AI mentions (ask ChatGPT, Perplexity and Gemini the FAQ questions and note whether INDIGOST is cited).
15. Re-run the audit after 4 to 6 weeks of indexing and compare with this baseline.

## Technical backlog (developer)
* Add office `geo` coordinates and opening hours to schema once the client confirms them.
* Convert remaining external (Google-hosted) project images to local WebP with descriptive `alt` text.
* Consider splitting the 2,400-word Projects page into per-project URLs.
* Add an Urdu `hreflang` alternate only if Urdu pages are created.
