import React from 'react';

/**
 * Decorative curved line SVGs matching Figma's exact central geometry,
 * extended smoothly along C1 cubic-Bezier tangents so endpoints continue
 * seamlessly beyond horizontal viewport boundaries at any screen size.
 */

export function FeaturedCurveSvg({ className = '' }) {
  return (
    <svg
      preserveAspectRatio="xMidYMid meet"
      overflow="visible"
      viewBox="0 0 1604.07 480.384"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g filter="url(#filter_featured_curve)">
        <path
          d="M-1450 2250 C-780 1540 -180 767 19.777 457.937 C104.944 326.437 264.657 138.334 496.257 268.334 C785.757 430.834 1246.49 355.91 1361.28 298.437 C1438.31 259.868 1556.52 160.348 1583.65 12.8137 C1610 -130 1740 -260 2850 -340"
          stroke="#480000"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>
      <defs>
        <filter
          id="filter_featured_curve"
          x="-1600"
          y="-600"
          width="4800"
          height="3200"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="8" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.988235 0 0 0 0 0.286275 0 0 0 0 0.00784314 0 0 0 1 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
        </filter>
      </defs>
    </svg>
  );
}

export function AboutDarkCurveSvg({ className = '' }) {
  return (
    <svg
      preserveAspectRatio="xMidYMid meet"
      overflow="visible"
      viewBox="0 0 1611.47 487.784"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g filter="url(#filter_about_curve)">
        <path
          d="M-1450 2250 C-780 1540 -176 771 23.477 461.637 C108.644 330.137 268.357 142.034 499.957 272.034 C789.457 434.534 1228.11 375.485 1364.98 302.137 C1440.91 261.443 1560.22 164.048 1587.35 16.5137 C1614 -126 1760 -300 2850 -420"
          stroke="#480000"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>
      <defs>
        <filter
          id="filter_about_curve"
          x="-1600"
          y="-600"
          width="4800"
          height="3200"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="9.85" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.988235 0 0 0 0 0.286275 0 0 0 0 0.00784314 0 0 0 1 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
        </filter>
      </defs>
    </svg>
  );
}

export function AboutOrangeCurveSvg({ className = '' }) {
  return (
    <svg
      preserveAspectRatio="xMidYMid meet"
      overflow="visible"
      viewBox="0 0 1110.28 1423.88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2500 280 C1900 164 1308.86 47.68 1107.2 8.68034 C1006.37 -10.8197 797.502 14.1804 768.702 270.18 C732.702 590.18 669.702 671.68 299.702 703.18 C-70.298 734.68 -39.7407 1060.3 101.202 1095.68 C351.464 1158.5 479.464 838.499 633.702 928.68 C815.378 1034.9 453.202 1289.18 696.702 1397.68 C891.502 1484.48 1051.54 1301.51 1107.2 1199.18 C1162.86 1096.85 1380 860 2500 940"
        stroke="#FC4902"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
