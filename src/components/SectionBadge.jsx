import React from 'react';
import badgeCursor from '../assets/badge-cursor.svg';
import './SectionBadge.css';

export default function SectionBadge({ label, variant = 'featured' }) {
  return (
    <div
      className={`section-badge section-badge--${variant}`}
      aria-label={label}
    >
      <div className="section-badge__frame">
        <span className="section-badge__handle section-badge__handle--tl" aria-hidden="true" />
        <span className="section-badge__handle section-badge__handle--tr" aria-hidden="true" />
        <span className="section-badge__handle section-badge__handle--bl" aria-hidden="true" />
        <span className="section-badge__handle section-badge__handle--br" aria-hidden="true" />
        <div className="section-badge__pill">
          <h2 className="section-badge__text">{label}</h2>
        </div>
      </div>
      <img
        src={badgeCursor}
        alt=""
        aria-hidden="true"
        className="section-badge__cursor"
      />
    </div>
  );
}
