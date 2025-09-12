import * as React from 'react';

export const ParkSmartIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" fill="hsl(var(--primary))" />
    <path d="M12 18h.01" stroke="hsl(var(--primary-foreground))" />
    <path d="M12 14v-4" stroke="hsl(var(--primary-foreground))" />
    <path d="M12 10a2 2 0 1 0-4 0v4" stroke="hsl(var(--primary-foreground))" />
  </svg>
);
