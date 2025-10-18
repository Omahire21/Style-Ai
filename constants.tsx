import React from 'react';

export const GENDER_OPTIONS = ['Male', 'Female'];
export const AGE_GROUP_OPTIONS = ['Teen (13-19)', 'Young Adult (20-30)', 'Adult (31-50)', 'Mature (51+)'];
export const OCCASION_OPTIONS = ['Casual Day Out', 'Work Meeting', 'Festive Celebration', 'Wedding Guest', 'Party Night', 'Travel'];
export const VIBE_OPTIONS = ['Trendy', 'Minimalist', 'Bohemian', 'Classic', 'Edgy', 'Comfortable'];
export const BUDGET_OPTIONS = ['Budget-Friendly', 'Mid-Range', 'High-End'];

export const SunIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 12a5 5 0 100-10 5 5 0 000 10z" />
    </svg>
);

export const MoonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

export const CloudIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999A5.002 5.002 0 1012 5a5.002 5.002 0 00-5 5.001A4.002 4.002 0 003 15z" />
    </svg>
);

export const PartlyCloudyIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5.5A5.5 5.5 0 0117.5 11a1 1 0 00.5 1.866A4.5 4.5 0 0114 19.5H8a4.5 4.5 0 01-1.36-8.823A5.5 5.5 0 0112 5.5z" clipRule="evenodd" fill="currentColor" fillOpacity="0.2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
    </svg>
);