import React from 'react';

/**
 * Orange decorative curved line SVG matching Figma's central geometry,
 * extended smoothly along C1 cubic-Bezier tangents so endpoints continue
 * seamlessly beyond the viewport edge at any screen size.
 */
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
