import React from 'react';
import SocialBar from '../components/SocialBar';

import logoMark from '../assets/logo-mark.svg';
import footerTopBtn from '../assets/footer-top-btn.svg';
import footerDivider from '../assets/footer-divider.svg';
import footerArrowUpRight from '../assets/footer-arrow-up-right.svg';

import './FooterSection.css';

export default function FooterSection({ onNavigate, onMissingLink }) {
  const handleScrollTop = (e) => {
    e.preventDefault();
    onNavigate('#home');
  };

  return (
    <footer id="contact" className="footer-section">
      <div className="footer-inner canvas-container">
        {/* Top bar */}
        <div className="footer-top-row">
          <a
            href="#home"
            className="footer-logo"
            aria-label="Back to top"
            onClick={handleScrollTop}
          >
            <img src={logoMark} alt="A. logo" width={33} height={35} />
          </a>

          <button
            type="button"
            className="footer-top-circle"
            aria-label="Scroll back to top"
            onClick={handleScrollTop}
          >
            <img src={footerTopBtn} alt="" aria-hidden="true" width={56} height={56} />
          </button>
        </div>

        {/* Big CTA */}
        <h2 className="footer-cta" data-reveal="heading">
          <span>INTERESTED IN</span>
          <span>WORKING TOGETHER ?</span>
        </h2>

        {/* Let's Connect + Divider + Social Bar */}
        <div className="footer-connect" data-reveal="connect">
          <p className="footer-connect__label">Let’s Connect</p>

          <div className="footer-connect__bar-wrap">
            <img
              src={footerDivider}
              alt=""
              aria-hidden="true"
              className="footer-connect__divider"
            />
            <div className="footer-connect__socials">
              <SocialBar variant="footer" onMissingLink={onMissingLink} />
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to top */}
        <div className="footer-meta">
          <p className="footer-meta__credit">
            Design &amp; developed
            <br />
            by Aryan Gupta
          </p>

          <div className="footer-meta__right">
            <p className="footer-meta__copyright">©2026 - All Rights Reserved</p>
            <button
              type="button"
              className="footer-meta__backtop"
              onClick={handleScrollTop}
            >
              <span>Back to top</span>
              <span className="footer-meta__arrow-wrap" aria-hidden="true">
                <img
                  src={footerArrowUpRight}
                  alt=""
                  className="footer-meta__arrow-img"
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Giant Outlined PORTFOLIO'26 Watermark */}
      <div className="footer-watermark-wrap" aria-hidden="true">
        <p className="footer-watermark" data-parallax="watermark">
          PORTFOLIO’26
        </p>
      </div>
    </footer>
  );
}
