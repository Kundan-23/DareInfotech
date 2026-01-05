export function StructuredData() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Dare Infotech",
        "alternateName": "Dare Infotech Solutions",
        "url": "https://dareinfotech.com",
        "logo": "https://dareinfotech.com/images/logo.png",
        "description": "Leading digital infrastructure partner for government & enterprise. Specializing in High-Volume Digitization, Business Process Automation (BPM), and Enterprise Document Management Systems (EDMS).",
        "foundingDate": "2010",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Kolkata",
            "addressRegion": "West Bengal",
            "addressCountry": "IN"
        },
        "sameAs": [
            "https://www.linkedin.com/company/dare-infotech"
        ],
        "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": ["English", "Hindi", "Bengali"]
        },
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Enterprise Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "High-Volume Digitization & Scanning"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "SoftwareApplication",
                        "name": "DareDOCS - Enterprise Document Management System"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "SoftwareApplication",
                        "name": "DareBPM - Business Process Automation Engine"
                    }
                }
            ]
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
