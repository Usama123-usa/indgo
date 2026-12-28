import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, url } from './config.js';

/**
 * One place for every page's <head>: title, description, canonical, Open Graph,
 * Twitter card, hreflang and any JSON-LD blocks passed in `schema`.
 */
const Seo = ({ title, description, path = '/', image = DEFAULT_OG_IMAGE, noindex = false, schema = [] }) => {
    const canonical = url(path);
    const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;
    const robots = noindex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="robots" content={robots} />
            <link rel="canonical" href={canonical} />
            <link rel="alternate" hrefLang="en-PK" href={canonical} />
            <link rel="alternate" hrefLang="x-default" href={canonical} />
            <meta name="geo.region" content="PK" />
            <meta name="geo.placename" content="Pakistan" />
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="en_PK" />
            <meta property="og:url" content={canonical} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />
            {schema.map((s, i) => (
                <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
            ))}
        </Helmet>
    );
};

export default Seo;
