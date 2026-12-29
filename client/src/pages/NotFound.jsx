import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';

const NotFound = () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center lg:py-32">
        <Seo title="Page not found | INDIGOST Group" description="This page could not be found." path="/404" noindex />
        <h1 className="h1 mb-4">Page not found</h1>
        <p className="mb-8">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
);

export default NotFound;
