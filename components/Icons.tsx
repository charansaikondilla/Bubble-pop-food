
import React from 'react';

export const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
    <circle cx="8.5" cy="14.5" r="1.5"/>
    <circle cx="15.5" cy="14.5" r="1.5"/>
    <circle cx="12" cy="17.5" r="1.5"/>
  </svg>
);

export const MilkTeaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16.5 10.5h.01m-3.01 0h.01m-3.01 0h.01m-3.01 0h.01m-3.01 0h.01m12.02 0h.01m-3.01 0h.01m-3.01 0h.01m-3.01 0h.01m-3.01 0h.01"/>
    <path d="M7 21h10v-3.333C17 15.93 16.07 14 14.333 14H9.667C7.93 14 7 15.93 7 17.667V21zM10 14V3h4v11"/>
    <circle cx="9" cy="18" r="1" /><circle cx="12" cy="18" r="1" /><circle cx="15" cy="18" r="1" />
  </svg>
);

export const FruitTeaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C9.24 2 7 4.24 7 7c0 2.76 2.24 5 5 5s5-2.24 5-5c0-2.76-2.24-5-5-5z" />
    <path d="M17 12c-2.76 0-5 2.24-5 5v7h10v-7c0-2.76-2.24-5-5-5z" />
    <path d="M7 12c2.76 0 5 2.24 5 5v7H2v-7c0-2.76 2.24-5 5-5z" />
  </svg>
);

export const ToppingsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="6" cy="18" r="2" />
        <circle cx="12" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
        <circle cx="9" cy="14" r="2" />
        <circle cx="15" cy="14" r="2" />
    </svg>
);

export const CombosIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 3H5a2 2 0 0 0-2 2v3" />
        <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
        <path d="M3 16v3a2 2 0 0 0 2 2h3" />
        <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
        <path d="M12 11l-3-3" />
        <path d="M15 11l-3 3" />
    </svg>
);


export const OffersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
);

export const SugarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7v10l8 4m0-14l8-4m-8 4v14" />
  </svg>
);

export const IceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6.5 17.5l-1.5 1.5M12 21v-4M21 5h-4M17 3v4M12 3v4M3 12h18M9.5 8.5l1.5 1.5M13 14l-1.5 1.5M17.5 12.5l-1.5 1.5" />
  </svg>
);

export const CartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export const ZomatoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8.2,19.2c0.2,0.1,0.5-0.1,0.5-0.3c-0.1-0.3-0.5-0.5-0.5-0.5C8.1,18.3,8,19,8.2,19.2z M10.4,19.2c-0.2,0-0.4-0.1-0.5-0.2 c-0.1-0.1,0-0.3,0-0.3c0-0.1,0.2-0.3,0.3-0.5c0.2-0.1,0.5-0.1,0.5-0.1S10.6,19.1,10.4,19.2z M12,1.3C5.9,1.3,1,6.2,1,12.3 S5.9,23.3,12,23.3s11-4.9,11-11S18.1,1.3,12,1.3z M15.2,12.6c0.8-0.6,1.2-1.6,1.2-2.8c0-2.3-1.6-4.1-3.8-4.1s-3.8,1.8-3.8,4.1 c0,1.2,0.5,2.2,1.2,2.8C8.5,13.2,7.5,14,7,15c-0.2,0.3,0,0.6,0.3,0.8l0,0c0.3,0.2,0.6,0,0.8-0.3c0.4-0.8,1.2-1.3,2.1-1.6l-0.8,5.1 c0,0.3,0.2,0.6,0.5,0.6h0.1c0.3,0,0.5-0.2,0.6-0.5l0.8-4.8c1,0.3,1.9,0.8,2.4,1.7c0.2,0.3,0.5,0.4,0.8,0.3l0,0 c0.3-0.2,0.4-0.5,0.3-0.8C16.5,14.1,15.7,13.2,15.2,12.6z" />
  </svg>
);

export const SwiggyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.72.63C7.44.63 3.1 3.2 3.1 8.35c0 3.73 2.19 6.23 5.3 7.42 1.95.73 1.95 2.15 1.95 2.15h.05c1.47 0 2.2-1.12 2.74-2.15.54-1.12.54-3.35 1.18-3.35 1.7 0 3.8.87 3.8 4.22 0 1.9-2.37 3.3-3.66 3.7-1.18.35-1.18.82-1.18.82 1.6 0 3.8-.57 5.1-2.05 1.83-2.05 2.65-4.82 2.65-7.52 0-5.2-4.34-7.77-9.62-7.77z" />
  </svg>
);

export const GameIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const FomoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C11.3 2 10.6 2.1 10 2.4C8.9 2.8 8.1 3.5 7.4 4.3C5.9 5.8 5 7.8 5 10V11C5 11.2 5 11.5 5.1 11.7C5.1 11.9 5.1 12.1 5.2 12.2C5.5 13.3 6.2 14.3 7.2 15C7.5 15.3 7.8 15.5 8 15.8V19C8 19.6 8.4 20 9 20H15C15.6 20 16 19.6 16 19V15.8C16.2 15.5 16.5 15.3 16.8 15C17.8 14.3 18.5 13.3 18.8 12.2C18.9 12.1 18.9 11.9 18.9 11.7C19 11.5 19 11.2 19 11V10C19 7.8 18.1 5.8 16.6 4.3C15.9 3.5 15.1 2.8 14 2.4C13.4 2.1 12.7 2 12 2M12 4C13.2 4 14.3 4.4 15.1 5.2C16.2 6.3 17 7.9 17 10V11C17 11.1 17 11.2 17 11.3C16.9 12 16.5 12.7 15.9 13.2C15.2 13.9 14.3 14.3 13.3 14.5C13.3 14.6 13.2 14.8 13.1 15C13 15.2 12.9 15.5 12.8 15.7L14 16.9V18H10V16.9L11.2 15.7C11.1 15.5 11 15.2 10.9 15C10.8 14.8 10.7 14.6 10.7 14.5C9.7 14.3 8.8 13.9 8.1 13.2C7.5 12.7 7.1 12 7 11.3C7 11.2 7 11.1 7 11V10C7 7.9 7.8 6.3 8.9 5.2C9.7 4.4 10.8 4 12 4Z"/>
  </svg>
);
