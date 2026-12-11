import type { SVGProps } from "react";

export interface NailCategoryIconProps extends SVGProps<SVGSVGElement> {
  /** Fill color for the nail silhouette path (defaults to a very light grey). */
  nailFill?: string;
}

export default function NailCategoryIcon({
  className = "w-5 h-8",
  nailFill = "#dddddd",
  ...props
}: NailCategoryIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 22 35"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 3,32 C 3,18 4,8 11,3 C 18,8 19,18 19,32"
        fill={nailFill}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
