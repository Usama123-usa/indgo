# SEO / AEO / GEO Audit Report: indigostsolar.com

**Business:** INDIGOST Group (Indigost Engineering Pvt Ltd): industrial & commercial solar EPC, BESS, EV charging
**Market:** Pakistan only. Priority cities: Islamabad, Lahore, Bahawalpur (+ Multan, Karachi, Rawalpindi, Swat)
**Audit date:** 2026-12-29 | **Live site audited:** https://www.indigostsolar.com | **Code:** `indgo/client`

> **Scores are the auditor's own estimates** from the checks listed below, using the weights of the `seo-audit` skill.
> They are not Google data. **No keyword-volume tool was available** (Semrush reports and DataForSEO were not
> reachable in this session), so keyword priorities are qualitative. Competitor information comes from web searches
> and company self-descriptions and should be spot-checked before it is quoted to the client.

---

## 1. Executive summary

| | Before | After (code ready, not yet deployed) |
|---|---|---|
| **Overall SEO health (est.)** | **31 / 100** | **78 / 100** |
| Technical SEO | 25 | 82 |
| Content quality | 35 | 70 |
| On-page SEO | 40 | 85 |
| Schema / structured data | 30 | 88 |
| Performance | 70 | 75 |
| AI search readiness (AEO/GEO) | 10 | 78 |
| Images | 60 | 70 |

The site had good-looking pages and real, valuable project data, but search engines and AI crawlers could barely use it:
every URL was an empty JavaScript shell, and every canonical, sitemap and schema URL pointed at the wrong domain.
Both are now fixed in code. **None of it has an effect until the change is deployed and the DNS issue is fixed.**

### Top 5 critical problems found (baseline)
1. **Wrong domain everywhere.** Canonicals, `og:url`, sitemap, robots.txt `Sitemap:` line and all JSON-LD said `https://indigost.com`, not `https://www.indigostsolar.com`. This tells Google the real site is a duplicate of another domain.
2. **Empty HTML for crawlers.** Every page returned the same 2.7 KB shell with no heading, text or page-specific title. Googlebot renders JS later and unreliably; GPTBot, ClaudeBot and PerplexityBot do not run JS at all, so the site was effectively invisible to AI answer engines.
3. **Soft 404s.** Any URL (even `/xyz`, `/favicon.ico`, `/llms.txt`) returned HTTP 200 with the home-page shell.
4. **No local/city content.** No Lahore, Islamabad, Bahawalpur, Karachi, Rawalpindi or Swat pages, although the company has offices in three of them and projects in many more.
5. **Apex domain DNS misconfigured.** `indigostsolar.com` still had two leftover GoDaddy A records beside Vercel's, so visitors/crawlers can land on the wrong server.

### Top 5 quick wins (done in code)
1. Correct domain in every canonical, OG tag, schema block, sitemap, robots.txt.
2. Pre-render all pages to static HTML (content, H1, title, meta, JSON-LD in the raw source).
3. Seven city landing pages built only from real project data.
4. FAQ sections with matching FAQPage schema (home + each city).
5. `robots.txt`, `sitemap.xml`, `llms.txt`, 1200x630 share image, real 404s, legacy-URL 301s, security headers.

---

## 2. Baseline evidence (live site, 2026-12-28/29)

| Check | Result |
|---|---|
| `/`, `/about`, `/services`, `/products`, `/projects`, `/media`, `/contact`, `/find-station`, `/privacy`, `/terms` | All HTTP 200, **identical 2,748-byte HTML shell** |
| Unknown URLs, `/favicon.ico`, `/llms.txt` | HTTP 200 returning HTML (soft 404) |
| `robots.txt` | `Allow: /`, `Sitemap: https://indigost.com/sitemap.xml` (**wrong domain**) |
| `sitemap.xml` | 10 URLs, all `https://indigost.com/...` (**wrong domain**) |
| Canonical / og:url / schema URLs | All `https://indigost.com` |
| `og:image` | `/images/logo.png`, a small logo, not a 1200x630 image |
| Contact-page LocalBusiness schema | One Lahore address only; `sameAs` = the wrong domain; no phone-based areaServed |
| FAQ / BreadcrumbList schema | None |
| hreflang / `en-PK` targeting | None |
| `llms.txt`, AI-bot rules | None |
| Legacy URLs (`/index.html`, `/about_us.html`, `/services.html`, `/product.html`) | Rendered as duplicate pages, no redirect |
| Security headers | HSTS only |
| Apex DNS | Vercel A record **plus** two GoDaddy A records (`13.248.243.5`, `76.223.105.230`); Vercel reports "misconfigured" |

Strengths worth keeping: HTTPS + HSTS; fast assets after the earlier speed work (WebP, lazy routes, cache headers);
descriptive titles/meta already written for most pages; `noindex` on Privacy/Terms; **23 real, documented projects**;
three real offices; a distinctive M-2 Motorway 240 kW EV network.

---

## 3. What was changed

### Technical
| Change | Where |
|---|---|
| Static pre-rendering of 17 pages + `404.html` + generated `sitemap.xml` (React 19 `prerender`, SSR entry, hydration) | `client/src/entry-server.jsx`, `client/scripts/prerender.mjs`, `client/src/main.jsx`, `client/package.json` (`build`) |
| Real 404 status for unknown URLs; `noindex` 404 page | `vercel.json` (SPA catch-all removed), `client/src/pages/NotFound.jsx` |
| Legacy URLs 301-redirect to clean URLs; `trailingSlash: false` | `vercel.json`, `client/src/App.jsx` |
| Security headers (nosniff, referrer-policy, X-Frame-Options, permissions-policy) | `vercel.json` |
| `robots.txt` with correct sitemap; explicit allow for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended; chatbot/contact API paths disallowed | `client/public/robots.txt` |
| Correct-domain sitemap with 15 URLs and fresh `lastmod` (generated at build) | `scripts/prerender.mjs` |
| Wrong email on the Privacy page (`info@indigost.com`) corrected | `client/src/pages/Privacy.jsx` |

### On-page
* One reusable `Seo` component: unique title, description, canonical, `robots` (with `max-image-preview:large`), Open Graph (`en_PK`), Twitter card, `hreflang en-PK` / `x-default`, geo meta.
* Titles rewritten with Pakistan + service keywords (all 54 to 65 characters), unique per page.
* New 1200x630 share image `client/public/images/og-default.jpg` (real site photo + logo).
* Every prerendered page has exactly one `<h1>`; no images lack `alt`.

### Schema (JSON-LD)
* `Organization` + `ElectricalContractor` with legal name, founding year, three office addresses, phone, email, real social profiles in `sameAs`, `areaServed` (Pakistan + 7 cities), `knowsAbout`.
* `WebSite`, `WebPage`, `ContactPage`, `BreadcrumbList` on inner pages, `Service` on services/city pages, `FAQPage` on home and every city page, `ItemList` of `ElectricVehicleChargingStation` for the M-2 hubs.

### AEO (answer engines) and GEO (generative engines)
* Visible FAQ blocks (native `<details>`, so answers are in the HTML) written as direct, citable answers with real figures (e.g. "2MW for PAF, 1.47MW for Naveena Denim, 1MW for UNICEF Islamabad").
* `llms.txt` summarising the company, facts and key pages for AI assistants.
* Server-rendered text, so non-JS AI crawlers can read it.

### Local / Pakistan targeting (`/solar-company-<city>`)
| Page | Evidence used (all from the Projects page / Contact page) |
|---|---|
| Lahore | Office Ferozepur Rd; Naveena Denim 1.47MW; UNICEF Manga Mandi 500kW; Kasur cold storage |
| Islamabad | Office F-11/1; UNICEF FDI 1MW; PAF Kamra 2MW; M-2 Chakri hub |
| Rawalpindi | Coordinated from Islamabad; Chakri hub is in Rawalpindi district; **no claim of a project inside the city** |
| Bahawalpur | Office Airport Rd; Drug Testing Laboratory 50kWp; Lodhran 500kW; Multan 750kW |
| Multan | Three plants, combined 1.78MW |
| Karachi | UNICEF EPI Warehouse 250kWp + 215kWh BESS (in progress); Sindh hospital plants |
| Swat | **Service-area page only**: coordinated from Islamabad; states plainly that listed projects are in other provinces |

Each page has one H1, project list, FAQ + schema, breadcrumb, links to neighbouring cities, and a "Solar in ..." internal-link block on the home page.

### Verification performed
* Production build succeeds; all 17 routes pre-rendered; 0 occurrences of `indigost.com` left in source, `dist`, `public` or `vercel.json`.
* Static server mimicking Vercel: raw HTML contains title, description, canonical, H1, JSON-LD; unknown URL returns **404**; client-side navigation between pages updates title/canonical/schema; **no console errors** after hydration.
* A hydration warning seen once was caused by `vite preview` serving the wrong file for clean URLs (a test-tool artefact), not by the site.

---

## 4. Keyword research (qualitative: volumes unavailable)

Priority is by commercial intent and fit with INDIGOST's real strengths.

| Tier | Theme | Example queries | Landing page |
|---|---|---|---|
| 1 | City + service (B2B) | solar company in Lahore; industrial solar Lahore; solar EPC Islamabad; solar company Bahawalpur; commercial solar Multan | `/solar-company-<city>` |
| 1 | Large-scale / industrial | 1MW solar plant Pakistan; factory solar Pakistan; hospital solar system Pakistan | `/services`, `/projects` |
| 1 | EV charging corridor | EV charging station M-2 motorway; fast charger Sial / Kallar Kahar / Chakri; EV charging Lahore Islamabad | `/find-station` |
| 2 | BESS | battery energy storage Pakistan; BESS for factories; Huawei LUNA2000 Pakistan; solar with battery storage | `/services`, city pages |
| 2 | Brand | INDIGOST; Indigost Engineering; indigostsolar | Home |
| 3 | Informational (AEO) | cost of 1MW solar plant in Pakistan; net metering Pakistan commercial; how long does a solar EPC project take | Future blog/guides |
| 3 | Smaller cities | solar Rawalpindi; solar Swat / KPK; solar Karachi industrial | city pages |

Roman-Urdu and Urdu variants ("solar panel lagwayen Lahore", "سولر سسٹم لاہور") exist but are mostly residential;
INDIGOST is B2B/EPC, so they are a later experiment, not a priority.

## 5. Competitor snapshot (from web search; verify before citing)

| Segment | Names found | Observation |
|---|---|---|
| Lahore solar | Sympl Energy, E-Green Solar, Premier Energy, Scope Solar, Smart Solar, Reon Energy, NRTC Energies, Zero Carbon Power, others | Many appear in "best solar company in Lahore" listicles and directories |
| Islamabad solar | Pleasant Solar, Renergy Solutions, Enabling Solutions, Zonergy | Same pattern |
| EV charging | HUBCO Green (+PSO, BYD), PSO, MORE (Pvt) Ltd (M-2 concessionaire), Tesla Industries | Competing on the same M-2 corridor |
| BESS / C&I | Reon Energy (22.7 MWh with Lucky Cement), K-Solar, Hithium partners, Wateen | Strong PR coverage |

**Gap INDIGOST can own:** competitors rely on generic claims and directory listings. INDIGOST has *documented, named,
quantified* projects (UNICEF programme, 2MW PAF plant, 240 kW M-2 chargers). The new city pages and FAQ use exactly
that evidence, which is what search and AI engines tend to cite. What INDIGOST still lacks is **third-party proof**
(reviews, press, directory profiles). See the action plan.

---

## 6. Issues that remain (not fixable in code alone)

| Priority | Issue | Owner |
|---|---|---|
| **Critical** | Delete the two GoDaddy A records on the apex domain (`13.248.243.5`, `76.223.105.230`); keep Vercel's | Client (GoDaddy DNS) |
| **Critical** | Deploy this code (push, Vercel rebuild) and re-test with Search Console URL Inspection | Developer |
| High | Add the site to **Google Search Console** and **Bing Webmaster Tools**; submit `sitemap.xml` | Client |
| High | Create/claim **Google Business Profiles** for the Lahore, Islamabad and Bahawalpur offices with identical name/address/phone | Client |
| High | Contact page still says "reply within 2 hours" while the email now says "shortly"; align the copy | Developer |
| Medium | Confirm the Lahore address (Contact page schema used "Al-Hafeez Heights, Gulberg III" before; the visible office list says "Central Park, Ferozepur Road"). One address must be used everywhere | Client |
| Medium | Add real latitude/longitude, opening hours, and photo to each office in schema once confirmed | Client + dev |
| Medium | Reviews/testimonials from real customers (none used; none invented) | Client |
| Medium | "Established 2015" appears on the About page; confirm with registration documents before keeping it in schema | Client |
| Low | Backlinks: LinkedIn (company page exists), ENF Solar, Pakistan solar/EV directories, UN Global Compact profile, UNICEF partner mentions, local press | Client |

See `ACTION-PLAN.md` for the sequenced plan.

## 7. Method and limits
* Live fetches with `curl` (headers + body) of all routes, robots.txt, sitemap.xml.
* Source review of every page, App routing, build pipeline and Vercel config.
* Post-change checks with a pre-render inspection script and in-browser console/hydration checks.
* **Not done:** Lighthouse/CrUX field data, Search Console data, backlink data, real keyword volumes, rank tracking. These need the client's accounts or paid tools. The "after" scores will be confirmed only after deployment and re-crawl.
