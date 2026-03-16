import * as React from 'react';

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 12l6-6 6 6-6 6-6-6z" />
    <path d="M10 12l6-6 6 6-6 6-6-6z" opacity="0.6" />
    <path d="M12 6V4" />
    <path d="M12 20v-2" />
    <path d="M18 12h2" />
    <path d="M4 12H2" />
  </svg>
);
