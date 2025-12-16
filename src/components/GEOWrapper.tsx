/**
 * GEO Wrapper Component
 * 
 * This component injects structured data (JSON-LD) into the page <head>
 * for AI chatbots to parse and understand.
 */

import { useEffect } from 'react';

interface GEOWrapperProps {
  structuredData: object | object[];
  children?: React.ReactNode;
}

export const GEOWrapper: React.FC<GEOWrapperProps> = ({ structuredData, children }) => {
  useEffect(() => {
    // Convert structured data to array if it's a single object
    const dataArray = Array.isArray(structuredData) ? structuredData : [structuredData];
    
    // Create script tags for each structured data object
    const scriptTags: HTMLScriptElement[] = [];
    
    dataArray.forEach((data, index) => {
      if (!data) return;
      
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = `structured-data-${index}`;
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
      scriptTags.push(script);
    });
    
    // Cleanup function to remove script tags when component unmounts
    return () => {
      scriptTags.forEach(script => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
  }, [structuredData]);
  
  return <>{children}</>;
};

export default GEOWrapper;
