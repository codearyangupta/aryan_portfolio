import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_LINKS } from '../config/links';

import logoMark from '../assets/logo-mark.svg';
import logoMarkLight from '../assets/logo-mark-light.svg';
import iconArrowUpRight from '../assets/icon-arrow-up-right.svg';
import iconArrowCircle from '../assets/icon-arrow-circle.svg';
import heroRobot from '../assets/hero-robot.png';
import heroAvatar from '../assets/hero-avatar.png';

import './HeroSection.css';

const NAV_ITEMS = [
  { num: '01', label: 'HOME', target: '#home' },
  { num: '02', label: 'WORK', target: '#work' },
  { num: '03', label: 'ABOUT ME', target: '#about' },
  { num: '04', label: 'CONTACT', target: '#contact' },
];

export default function HeroSection({ onNavigate, onMissingLink }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const handleResumeClick = (e) => {
    if (!PORTFOLIO_LINKS.resume) {
      e.preventDefault();
      onMissingLink('Add your Resume link in src/config/links.js when ready!');
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Top Navigation */}
      <header ref={headerRef} className="hero-header canvas-container">
        <a
          href="#home"
          className="hero-logo"
          aria-label="Aryan Gupta Home"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <img src={logoMark} alt="A. logo" width={33} height={35} />
        </a>

        <nav className="hero-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={item.target}
              className="hero-nav__link"
              onClick={(e) => handleNavClick(e, item.target)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hero-header__actions">
          <a
            href={PORTFOLIO_LINKS.resume || '#'}
            target={PORTFOLIO_LINKS.resume ? '_blank' : undefined}
            rel={PORTFOLIO_LINKS.resume ? 'noopener noreferrer' : undefined}
            className="hero-resume-btn"
            onClick={handleResumeClick}
          >
            <span>RESUME</span>
            <img
              src={iconArrowUpRight}
              alt=""
              aria-hidden="true"
              className="hero-resume-btn__icon"
            />
          </a>

          <button
            type="button"
            className={`hero-menu-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-lines" aria-hidden="true">
              <span className="hamburger-line hamburger-line--top" />
              <span className="hamburger-line hamburger-line--mid" />
              <span className="hamburger-line hamburger-line--bot" />
            </span>
          </button>
        </div>

        {/* Enhanced Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="hero-mobile-nav" aria-label="Mobile navigation">
            <div className="hero-mobile-nav__header">
              <span className="hero-mobile-nav__kicker">Navigation</span>
              <span className="hero-mobile-nav__tag">PORTFOLIO’26</span>
            </div>

            <div className="hero-mobile-nav__list">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.target}
                  href={item.target}
                  className="hero-mobile-nav__link"
                  onClick={(e) => handleNavClick(e, item.target)}
                >
                  <span className="hero-mobile-nav__left">
                    <span className="hero-mobile-nav__num">{item.num}</span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight size={18} className="hero-mobile-nav__arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Hero Stage */}
      <div className="hero-stage canvas-container">
        <div className="hero-typography">
          <h1 className="hero-name" data-parallax="hero-name">
            ARYAN GUPTA
          </h1>
          <p className="hero-role" data-parallax="hero-role">
            ui/ux designer
          </p>
        </div>

        <div className="hero-visual" data-parallax="hero-robot">
          <img
            src={heroRobot}
            alt="Futuristic 3D glass AI designer illustration"
            className="hero-visual__img"
          />
        </div>

        {/* Soft bottom fade matching Figma Frame 9 (66:64) */}
        <div className="hero-bottom-fade" aria-hidden="true" />

        {/* Bottom row: Tagline + Let's talk frosted card */}
        <div className="hero-bottom-bar">
          <p className="hero-tagline">
            I design clean, creative interfaces.
            <br />
            Making experiences simple.
          </p>

          <a
            href="#contact"
            className="talk-card"
            onClick={(e) => handleNavClick(e, '#contact')}
            aria-label="Let's talk — jump to contact section"
          >
            <div className="talk-card__inner">
              <div className="talk-card__left">
                <div className="talk-card__avatar-wrap">
                  <img
                    src={heroAvatar}
                    alt="Aryan Gupta"
                    className="talk-card__avatar"
                  />
                </div>
                <div className="talk-card__meta">
                  <span className="talk-card__eyebrow">Let’s talk</span>
                  <div className="talk-card__identity">
                    <span className="talk-card__name">ARYAN GUPTA</span>
                    <span className="talk-card__title">UI/UX Designer</span>
                  </div>
                </div>
              </div>

              <div className="talk-card__right">
                <img
                  src={logoMarkLight}
                  alt=""
                  aria-hidden="true"
                  className="talk-card__logo"
                />
                <span className="talk-card__arrow-btn" aria-hidden="true">
                  <img src={iconArrowCircle} alt="" className="talk-card__arrow-icon" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
