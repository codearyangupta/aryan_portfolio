import React from 'react';
import { PORTFOLIO_LINKS } from '../config/links';

import iconX from '../assets/icon-x.svg';
import iconInstagram from '../assets/icon-instagram.svg';
import iconLinkedin from '../assets/icon-linkedin.svg';
import iconFiverr from '../assets/icon-fiverr.svg';
import iconDribbble from '../assets/icon-dribbble.svg';
import iconBehance from '../assets/icon-behance.svg';

import footerIconX from '../assets/footer-icon-x.svg';
import footerIconInstagram from '../assets/footer-icon-instagram.svg';
import footerIconLinkedin from '../assets/footer-icon-linkedin.svg';
import footerIconFiverr from '../assets/footer-icon-fiverr.svg';
import footerIconDribbble from '../assets/footer-icon-dribbble.svg';
import footerIconBehance from '../assets/footer-icon-behance.svg';

import './SocialBar.css';

const SOCIAL_ITEMS = [
  { key: 'twitter', label: 'X (Twitter)', cardIcon: iconX, footerIcon: footerIconX, wCard: 18, hCard: 18, wFooter: 27, hFooter: 28 },
  { key: 'instagram', label: 'Instagram', cardIcon: iconInstagram, footerIcon: footerIconInstagram, wCard: 20, hCard: 20, wFooter: 29, hFooter: 30 },
  { key: 'linkedin', label: 'LinkedIn', cardIcon: iconLinkedin, footerIcon: footerIconLinkedin, wCard: 18, hCard: 18, wFooter: 27, hFooter: 28 },
  { key: 'fiverr', label: 'Fiverr', cardIcon: iconFiverr, footerIcon: footerIconFiverr, wCard: 20, hCard: 20, wFooter: 29, hFooter: 30 },
  { key: 'dribbble', label: 'Dribbble', cardIcon: iconDribbble, footerIcon: footerIconDribbble, wCard: 18, hCard: 18, wFooter: 27, hFooter: 28 },
  { key: 'behance', label: 'Behance', cardIcon: iconBehance, footerIcon: footerIconBehance, wCard: 20, hCard: 20, wFooter: 30, hFooter: 30 },
];

export default function SocialBar({ variant = 'footer', onMissingLink }) {
  const isCard = variant === 'card';

  const handleClick = (e, item) => {
    const url = PORTFOLIO_LINKS.socials?.[item.key];
    if (!url) {
      e.preventDefault();
      if (onMissingLink) {
        onMissingLink(`${item.label} link can be added in src/config/links.js`);
      }
    }
  };

  return (
    <nav
      className={`social-bar social-bar--${variant}`}
      aria-label="Social media links"
    >
      {SOCIAL_ITEMS.map((item) => {
        const href = PORTFOLIO_LINKS.socials?.[item.key] || '#';
        const src = isCard ? item.cardIcon : item.footerIcon;
        const w = isCard ? item.wCard : item.wFooter;
        const h = isCard ? item.hCard : item.hFooter;

        return (
          <a
            key={item.key}
            href={href}
            target={href !== '#' ? '_blank' : undefined}
            rel={href !== '#' ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={item.label}
            className="social-bar__link"
            onClick={(e) => handleClick(e, item)}
          >
            <img
              src={src}
              alt={item.label}
              width={w}
              height={h}
              style={{ width: `${w}px`, height: `${h}px` }}
              className="social-bar__icon"
            />
          </a>
        );
      })}
    </nav>
  );
}
