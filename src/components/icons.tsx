import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15.003 3.515A4.502 4.502 0 0 0 12 2.5c-1.398 0-2.68.63-3.515 1.62M18.898 9.5H19a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1.102" />
      <path d="M5.102 9.5H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1.102" />
      <path d="M12 2.5C10.5 5.5 10.5 10 13 12.5" />
      <path d="M12 2.5c1.5 3 1.5 7.5-1 10" />
      <path d="M12 18.5v-5" />
      <path d="M12 18.5a2.5 2.5 0 0 0 4.53-1.785A2.5 2.5 0 0 0 12 14.5a2.5 2.5 0 0 0-4.53 2.215A2.5 2.5 0 0 0 12 18.5Z" />
    </svg>
  ),
};
