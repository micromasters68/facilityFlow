import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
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
      <path d="M4 7V5c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2v2" />
      <path d="M4 17v2c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-2" />
      <path d="M12 17v-3.3a2 2 0 0 0-.6-1.4L8 9" />
      <path d="m16 9-3.4 3.3a2 2 0 0 1-.6 1.4V17" />
      <path d="M15 9h-6" />
    </svg>
  );
}
