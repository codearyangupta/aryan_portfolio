import React from 'react';
import SectionBadge from '../components/SectionBadge';
import { PORTFOLIO_LINKS } from '../config/links';

import koshMockup from '../assets/kosh-mockup.png';
import iconArrowCircleLight from '../assets/icon-arrow-circle-light.svg';

import './FeaturedWorkSection.css';

const TICKER_ITEMS = Array.from({ length: 10 }, (_, idx) => idx);

function TickerGroup({ hidden = false }) {
  return (
    <div className="case-card__ticker-track" aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((i) => (
        <React.Fragment key={i}>
          <span>8 min read</span>
          <span className="case-card__ticker-dot">•</span>
        </React.Fragment>
      ))}
    </div>
  );
}

export default function FeaturedWorkSection() {
  return (
    <section id="work" className="featured-section">
      <div className="featured-inner canvas-container">
        <div className="featured-badge-wrap" data-reveal="badge">
          <SectionBadge label="FEATURED WORK" variant="featured" />
        </div>

        <article className="case-card" data-reveal="case-card">
          {/* Subtle Figma noise texture overlay */}
          <div className="case-card__noise" aria-hidden="true" />

          {/* Top maroon ticker strip — continuous marquee animation */}
          <div className="case-card__ticker" aria-hidden="true">
            <div className="case-card__ticker-marquee">
              <TickerGroup />
              <TickerGroup hidden />
            </div>
          </div>

          <div className="case-card__body">
            {/* Left project summary */}
            <div className="case-card__info">
              <p className="case-card__eyebrow">CASE STUDY 01</p>

              <h3 className="case-card__title">
                AUTOMATED INVOICE GENERATION AND INVENTORY MONITORING SYSTEM
              </h3>

              <a
                href={PORTFOLIO_LINKS.caseStudyKosh}
                target="_blank"
                rel="noopener noreferrer"
                className="case-card__cta"
              >
                <span>VIEW CASE STUDY</span>
                <img
                  src={iconArrowCircleLight}
                  alt=""
                  aria-hidden="true"
                  className="case-card__cta-icon"
                />
              </a>
            </div>

            {/* Right KOSH laptop mockup */}
            <div className="case-card__mockup">
              <img
                src={koshMockup}
                alt="KOSH Automated Invoice Generation and Inventory Monitoring System laptop mockup"
                className="case-card__mockup-img"
              />

              <div className="case-card__mockup-glow" aria-hidden="true" />

              <span className="case-card__kosh case-card__kosh--left" aria-hidden="true">
                KOSH
              </span>
              <span className="case-card__kosh case-card__kosh--right" aria-hidden="true">
                KOSH
              </span>

              <span className="case-card__mockup-tag">UI/UX Case Study</span>

              <p className="case-card__mockup-caption">
                An automated invoice generation and inventory monitoring system
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
