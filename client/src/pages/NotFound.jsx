import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';

const NotFound = () => (
    <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <Seo title="Page not found | INDIGOST Group" description="This page could not be found." path="/404" noindex />
        <h1 className="text-5xl font-bold text-deep-indigo mb-4">Page not found</h1>
        <p className="text-gray-500 mb-8">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="rounded-full bg-primary px-7 py-3 font-bold text-white">Back to home</Link>
    </div>
);

export default NotFound;
