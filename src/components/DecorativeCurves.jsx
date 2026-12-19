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

/**
 * Figma Vector 14: The maroon wireframe basket cradling the "How I Design ?"
 * skill pills, with the top-left sloped handle extending seamlessly off the
 * left viewport edge on both 1440px and wider monitors.
 */
export function SkillsBasketSvg({ className = '' }) {
  return (
    <svg
      preserveAspectRatio="none"
      overflow="visible"
      viewBox="0 0 908.749 399.455"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M-900 -225.35 L53.1476 14.757C58.3939 16.0793 62.2728 20.5127 62.8866 25.8882L104.051 386.429C104.8 392.996 110.358 397.955 116.967 397.955H875.596C882.277 397.955 887.87 392.89 888.532 386.241L896.29 308.254C896.657 304.564 898.581 301.207 901.58 299.027L907.867 294.455"
        stroke="#480000"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
