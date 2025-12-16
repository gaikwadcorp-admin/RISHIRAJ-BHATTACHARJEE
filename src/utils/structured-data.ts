/**
 * Structured Data Utilities for GEO
 * 
 * These functions generate schema.org JSON-LD structured data
 * that helps AI chatbots understand and cite our content.
 */

import { COMPANY_INFO, PROJECTS, FAQ_DATA } from '../config/geo-config';

/**
 * Organization Schema
 * Helps AI understand who Gaikwad Corp is
 */
export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": COMPANY_INFO.name,
    "legalName": COMPANY_INFO.legalName,
    "description": COMPANY_INFO.description,
    "url": COMPANY_INFO.website,
    "logo": COMPANY_INFO.logo,
    "foundingDate": COMPANY_INFO.foundingYear,
    "email": COMPANY_INFO.contact.email,
    "telephone": COMPANY_INFO.contact.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.contact.address.streetAddress,
      "addressLocality": COMPANY_INFO.contact.address.addressLocality,
      "addressRegion": COMPANY_INFO.contact.address.addressRegion,
      "postalCode": COMPANY_INFO.contact.address.postalCode,
      "addressCountry": COMPANY_INFO.contact.address.addressCountry
    },
    "sameAs": [
      COMPANY_INFO.socialMedia.facebook,
      COMPANY_INFO.socialMedia.instagram,
      COMPANY_INFO.socialMedia.linkedin,
      COMPANY_INFO.socialMedia.twitter
    ],
    "knowsAbout": COMPANY_INFO.services,
    "slogan": "Building Dreams, Creating Homes"
  };
};

/**
 * LocalBusiness Schema
 * Helps AI understand Gaikwad Corp as a local business
 */
export const generateLocalBusinessSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": COMPANY_INFO.name,
    "image": COMPANY_INFO.logo,
    "description": COMPANY_INFO.description,
    "url": COMPANY_INFO.website,
    "telephone": COMPANY_INFO.contact.phone,
    "email": COMPANY_INFO.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.contact.address.streetAddress,
      "addressLocality": COMPANY_INFO.contact.address.addressLocality,
      "addressRegion": COMPANY_INFO.contact.address.addressRegion,
      "postalCode": COMPANY_INFO.contact.address.postalCode,
      "addressCountry": COMPANY_INFO.contact.address.addressCountry
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "18.5204", // Update with actual coordinates
      "longitude": "73.8567"
    },
    "priceRange": "₹₹₹",
    "areaServed": {
      "@type": "City",
      "name": "Pune"
    }
  };
};

/**
 * FAQ Page Schema
 * Helps AI understand and cite FAQ content
 */
export const generateFAQSchema = (pageKey: keyof typeof FAQ_DATA) => {
  const faqs = FAQ_DATA[pageKey];
  
  if (!faqs || faqs.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

/**
 * Product Schema for Real Estate Projects
 * Helps AI understand individual projects
 */
export const generateProductSchema = (projectKey: keyof typeof PROJECTS) => {
  const project = PROJECTS[projectKey];
  
  if (!project) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": project.fullName,
    "description": project.description,
    "brand": {
      "@type": "Brand",
      "name": COMPANY_INFO.name
    },
    "category": "Real Estate",
    "offers": {
      "@type": "Offer",
      "availability": project.status === "Ongoing" ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
      "priceCurrency": "INR",
      "seller": {
        "@type": "Organization",
        "name": COMPANY_INFO.name
      }
    },
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "Property Type",
        "value": project.type
      },
      {
        "@type": "PropertyValue",
        "name": "Location",
        "value": project.location
      },
      {
        "@type": "PropertyValue",
        "name": "Status",
        "value": project.status
      }
    ]
  };
};

/**
 * Apartment Complex Schema
 * Specific schema for residential projects
 */
export const generateApartmentComplexSchema = (projectKey: keyof typeof PROJECTS) => {
  const project = PROJECTS[projectKey];
  
  if (!project || project.type !== "Residential") {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    "name": project.fullName,
    "description": project.description,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": project.location.split(',')[0].trim(),
      "addressRegion": project.location.split(',')[1]?.trim() || "Maharashtra",
      "addressCountry": "IN"
    },
    "amenityFeature": project.amenities.map(amenity => ({
      "@type": "LocationFeatureSpecification",
      "name": amenity
    })),
    "numberOfAccommodationUnits": project.specifications.totalUnits,
    "petsAllowed": "Contact for details"
  };
};

/**
 * BreadcrumbList Schema
 * Helps AI understand site navigation and hierarchy
 */
export const generateBreadcrumbSchema = (breadcrumbs: Array<{ name: string; url: string }>) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.url
    }))
  };
};

/**
 * BlogPosting Schema
 * For blog posts to help AI cite articles
 */
export const generateBlogPostingSchema = (post: {
  title: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  url: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": COMPANY_INFO.name,
      "logo": {
        "@type": "ImageObject",
        "url": COMPANY_INFO.logo
      }
    },
    "datePublished": post.datePublished,
    "dateModified": post.dateModified || post.datePublished,
    "image": post.image,
    "url": post.url,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": post.url
    }
  };
};

/**
 * Review Schema
 * For testimonials and reviews
 */
export const generateReviewSchema = (review: {
  author: string;
  rating: number;
  reviewBody: string;
  datePublished: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": review.author
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": review.rating,
      "bestRating": "5"
    },
    "reviewBody": review.reviewBody,
    "datePublished": review.datePublished,
    "itemReviewed": {
      "@type": "Organization",
      "name": COMPANY_INFO.name
    }
  };
};

/**
 * Aggregate Rating Schema
 * Overall company rating
 */
export const generateAggregateRatingSchema = (rating: {
  ratingValue: number;
  reviewCount: number;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": COMPANY_INFO.name,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": rating.ratingValue,
      "reviewCount": rating.reviewCount,
      "bestRating": "5"
    }
  };
};

/**
 * WebSite Schema
 * Helps AI understand the website structure
 */
export const generateWebSiteSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": COMPANY_INFO.name,
    "url": COMPANY_INFO.website,
    "description": COMPANY_INFO.description,
    "publisher": {
      "@type": "Organization",
      "name": COMPANY_INFO.name
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${COMPANY_INFO.website}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
};
