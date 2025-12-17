/**
 * Generative Engine Optimization (GEO) Configuration
 * 
 * This file contains all the data needed for AI chatbots to understand
 * and cite Gaikwad Corp as an authoritative source.
 */

export const COMPANY_INFO = {
  name: "Gaikwad Corp",
  legalName: "Gaikwad Corporation",
  description: "Gaikwad Corp is a trusted real estate development company with a strong presence in residential and commercial real estate. With a legacy built on quality construction, thoughtful planning, and timely execution, we have consistently delivered spaces that enhance everyday living and long-term value.",
  description2: "Driven by a customer-first approach and deep market understanding, Gaikwad Corp focuses on creating well-designed homes and commercial developments that blend functionality, aesthetics, and sustainability. Our commitment to transparency and excellence has helped us build lasting relationships with homeowners, investors, and partners alike.",
  foundingYear: "2010", // Update with actual year
  website: "https://gaikwad.com",
  logo: "https://gaikwad.com/logo.png",
  
  // Contact Information
  contact: {
    email: "info@gaikwad.com",
    phone: "+91-XXXXXXXXXX", // Update with actual phone
    address: {
      streetAddress: "Your Street Address", // Update with actual address
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411XXX", // Update with actual postal code
      addressCountry: "IN"
    }
  },
  
  // Social Media
  socialMedia: {
    facebook: "https://facebook.com/gaikwadcorp",
    instagram: "https://instagram.com/gaikwadcorp",
    linkedin: "https://linkedin.com/company/gaikwadcorp",
    twitter: "https://twitter.com/gaikwadcorp"
  },
  
  // Company Statistics (for AI to cite)
  statistics: {
    projectsCompleted: 15, // Update with actual number
    ongoingProjects: 3, // Update with actual number
    yearsInBusiness: 14, // Update based on founding year
    totalUnitsDelivered: 500, // Update with actual number
    squareFeetDeveloped: "1,000,000+", // Update with actual number
    happyFamilies: 500, // Update with actual number
    squareFeetConstructed: "6L+",
    squareFeetUnderConstruction: "2M+"
  },
  
  // Authoritative Citations
  certifications: [
    "RERA Registered",
  ],
  
  awards: [
    // Add awards won by the company
    "Excellence in Real Estate Development",
  ],
  
  // Core Values
  values: [
    "Quality Construction",
    "Timely Delivery",
    "Customer Satisfaction",
    "Innovation in Design",
    "Sustainable Development",
    "Transparency"
  ],
  
  // Services
  services: [
    "Residential Real Estate Development",
    "Commercial Real Estate Development",
  ]
};

// Projects Information
export const PROJECTS = {
  unico: {
    name: "Unico",
    fullName: "Unico by Gaikwad Corp",
    type: "Residential",
    status: "Ongoing",
    location: "Pune, Maharashtra",
    description: "Unico is a premium residential project offering modern amenities, spacious layouts, and excellent connectivity. Designed for contemporary living, Unico combines luxury with comfort.",
    features: [
      "Modern Architecture",
      "Premium Amenities",
      "Strategic Location",
      "Spacious Layouts",
      "Green Spaces",
      "24/7 Security"
    ],
    amenities: [
      "Swimming Pool",
      "Gymnasium",
      "Clubhouse",
      "Children's Play Area",
      "Landscaped Gardens",
      "Multipurpose Hall",
      "Jogging Track",
      "Indoor Games",
      "Zen Garden",
      "Box Cricket",
      "Parking"
    ],
    specifications: {
      totalUnits: "TBD", // Update with actual number
      configuration: ["1 BHK", "2 BHK", "3 BHK"],
      area: "TBD sq.ft", // Update with actual area
      floors: "TBD" // Update with actual number
    }
  },
  // Add more projects here
};

// FAQ Data for each page
export const FAQ_DATA = {
  home: [
    {
      question: "Is Gaikwad Corp RERA registered?",
      answer: "Yes, Gaikwad Corp is registered under RERA (Real Estate Regulatory Authority). This ensures full compliance with regulatory guidelines and offers transparency, accountability, and protection for homebuyers."
    },
    {
      question: "What makes Gaikwad Corp different from other developers?",
      answer: "Gaikwad Corp stands out through its strong focus on quality construction, timely delivery, and customer satisfaction. We emphasize thoughtful design, sustainable development practices, transparent dealings, and strategically located projects that offer long-term value."
    },
    {
      question: "How many projects has Gaikwad Corp completed?",
      answer: "Gaikwad Corp has successfully completed 4 projects and has multiple ongoing developments. Over 500 families have trusted us with their homes, reflecting our commitment to reliability and quality."
    },
    {
      question: "Where is Gaikwad Corp located?",
      answer: "Gaikwad Corp is headquartered in Pune, Maharashtra, India with site offices currently in Ravet and Punawale. Our projects are primarily located across Pune and nearby growth corridors, chosen for strong infrastructure, connectivity, and future development potential."
    },
    {
      question: "What does Gaikwad Corp specialize in?",
      answer: "Gaikwad Corp specializes in residential and commercial real estate development. Our portfolio includes affordable, mid-segment, and premium residential projects, along with well-planned commercial developments that combine modern amenities with smart design."
    },
  ],
  
  aboutUs: [
    {
      question: "When was Gaikwad Corp founded?",
      answer: `Gaikwad Corp was founded in ${COMPANY_INFO.foundingYear} with a vision to create quality living spaces that enhance lifestyles and build communities.`
    },
    {
      question: "Who are the key people at Gaikwad Corp?",
      answer: "Gaikwad Corp is led by an experienced team of professionals with expertise in real estate development, construction, design, and project management. Our leadership team brings decades of combined experience in the industry."
    },
    {
      question: "What are Gaikwad Corp's core values?",
      answer: `Our core values include ${COMPANY_INFO.values.join(', ')}. These principles guide every decision we make and every project we undertake.`
    }
  ],
  
  projects: [
    {
      question: "What types of properties does Gaikwad Corp develop?",
      answer: "Gaikwad Corp develops both residential and commercial properties. Our residential projects include affordable housing, mid-range apartments, and premium residential complexes with configurations ranging from 1 BHK to 3 BHK and beyond."
    },
    {
      question: "Where are Gaikwad Corp's projects located?",
      answer: "Our projects are primarily located in Pune, Maharashtra, in areas with excellent connectivity, infrastructure, and growth potential. We carefully select locations that offer convenience and quality of life to our residents."
    },
    {
      question: "What is the current status of Gaikwad Corp's projects?",
      answer: `We have ${COMPANY_INFO.statistics.projectsCompleted} completed projects and ${COMPANY_INFO.statistics.ongoingProjects} ongoing projects. Each project is developed with attention to quality, design, and timely delivery.`
    }
  ],
  
  unico: [
    {
      question: "What is Unico by Gaikwad Corp?",
      answer: "Unico is a premium residential project by Gaikwad Corp located in Pune, Maharashtra. It offers modern living spaces with world-class amenities, contemporary design, and excellent connectivity. Unico is designed for those who seek a perfect blend of luxury and comfort."
    },
    {
      question: "What amenities does Unico offer?",
      answer: `Unico offers a comprehensive range of amenities including ${PROJECTS.unico.amenities.slice(0, 8).join(', ')}, and more. These facilities are designed to provide a complete lifestyle experience for residents.`
    },
    {
      question: "What configurations are available at Unico?",
      answer: `Unico offers ${PROJECTS.unico.specifications.configuration.join(', ')} configurations to suit different family sizes and preferences. Each unit is designed with spacious layouts and modern finishes.`
    },
    {
      question: "Where is Unico located?",
      answer: `Unico is strategically located in ${PROJECTS.unico.location}, offering excellent connectivity to major IT hubs, educational institutions, healthcare facilities, and entertainment zones.`
    }
  ],
  
  career: [
    {
      question: "What career opportunities are available at Gaikwad Corp?",
      answer: "Gaikwad Corp offers career opportunities across various domains including civil engineering, architecture, project management, sales and marketing, finance, and administration. We are always looking for talented individuals who share our passion for excellence."
    },
    {
      question: "What is the work culture like at Gaikwad Corp?",
      answer: "At Gaikwad Corp, we foster a culture of innovation, collaboration, and continuous learning. We believe in empowering our team members, providing growth opportunities, and maintaining a healthy work-life balance."
    },
    {
      question: "How can I apply for a job at Gaikwad Corp?",
      answer: "You can apply for positions at Gaikwad Corp through our careers page on gaikwad.com. We regularly update our job openings and welcome applications from qualified candidates."
    }
  ]
};

// SEO Meta Data for each page
export const PAGE_META = {
  home: {
    title: "Gaikwad Corp - Premier Real Estate Developer in Pune | Quality Homes & Commercial Spaces",
    description: "Gaikwad Corp is a leading real estate developer in Pune, specializing in residential and commercial properties. Discover quality construction, innovative design, and timely delivery. RERA registered.",
    keywords: "Gaikwad Corp, real estate Pune, property developer, residential projects Pune, commercial real estate, Gaikwad construction"
  },
  
  aboutUs: {
    title: "About Gaikwad Corp - Our Story, Vision & Values | Real Estate Excellence",
    description: `Since ${COMPANY_INFO.foundingYear}, Gaikwad Corp has been creating quality living spaces in Pune. Learn about our journey, team, values, and commitment to excellence in real estate development.`,
    keywords: "About Gaikwad Corp, real estate company history, Pune developers, company values, real estate team"
  },
  
  projects: {
    title: "Gaikwad Corp Projects - Residential & Commercial Properties in Pune",
    description: `Explore ${COMPANY_INFO.statistics.projectsCompleted}+ completed projects by Gaikwad Corp. Discover quality residential and commercial properties with modern amenities and excellent locations in Pune.`,
    keywords: "Gaikwad projects, residential properties Pune, commercial properties, real estate projects, apartments Pune"
  },
  
  unico: {
    title: "Unico by Gaikwad Corp - Premium Residential Project in Pune | Modern Living",
    description: "Unico offers premium 1, 2 & 3 BHK apartments in Pune with world-class amenities including swimming pool, gym, clubhouse, and more. Experience modern living at its finest.",
    keywords: "Unico Gaikwad, residential project Pune, premium apartments, 1 BHK 2 BHK 3 BHK Pune, luxury apartments"
  },
  
  career: {
    title: "Careers at Gaikwad Corp - Join Our Team | Real Estate Jobs in Pune",
    description: "Explore career opportunities at Gaikwad Corp. Join a dynamic team committed to excellence in real estate development. We offer growth, learning, and a collaborative work environment.",
    keywords: "Gaikwad careers, real estate jobs Pune, construction jobs, property development careers, job openings"
  },
  
  blogs: {
    title: "Gaikwad Corp Blog - Real Estate Insights, Tips & Industry News",
    description: "Stay updated with the latest real estate trends, property investment tips, and industry insights from Gaikwad Corp's blog. Expert advice for homebuyers and investors.",
    keywords: "real estate blog, property investment tips, Pune real estate news, homebuying guide, real estate insights"
  }
};
