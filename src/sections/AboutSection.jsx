import React from 'react';
import SectionBadge from '../components/SectionBadge';
import SocialBar from '../components/SocialBar';
import { AboutDarkCurveSvg, AboutOrangeCurveSvg } from '../components/DecorativeCurves';

import notebookRings from '../assets/notebook-rings.svg';
import lanyardShadow from '../assets/lanyard-shadow.svg';
import lanyardStrap from '../assets/lanyard-strap.svg';
import lanyardPin from '../assets/lanyard-pin.svg';
import aboutPolaroid from '../assets/about-polaroid.png';
import artistRobot from '../assets/artist-robot.png';

import './AboutSection.css';

export default function AboutSection({ onMissingLink }) {
  return (
    <section id="about" className="about-section">
      {/* Background decorative sweeping curves */}
      <div className="about-curve-orange" data-parallax="curve-orange" aria-hidden="true">
        <AboutOrangeCurveSvg className="about-curve-orange__img" />
      </div>

      <div className="about-curve-dark" data-parallax="curve-about" aria-hidden="true">
        <AboutDarkCurveSvg className="about-curve-dark__img" />
      </div>

      <div className="about-inner canvas-container">
        <div className="about-badge-wrap" data-reveal="badge">
          <SectionBadge label="ABOUT ME" variant="about" />
        </div>

        {/* Tilted Notebook (base) -> Lanyard (middle) -> ID Card Polaroid (top) */}
        <div className="notebook-stage">
          {/* Layer 1 (Base): Open Maroon Notebook */}
          <div className="notebook-card" data-parallax="notebook">
            <div className="notebook-card__shell">
              {/* Left Page (Speckled confetti paper + Signature + Socials) */}
              <div className="notebook-page notebook-page--left">
                <div className="notebook-page__confetti" aria-hidden="true" />

                {/* Mobile/Tablet inline ID Card + Lanyard above left page (shown < 900px) */}
                <div className="polaroid-inline-wrap">
                  <div className="polaroid-inline-lanyard" aria-hidden="true">
                    <img src={lanyardShadow} alt="" className="polaroid-inline-lanyard__shadow" />
                    <img src={lanyardStrap} alt="" className="polaroid-inline-lanyard__strap" />
                  </div>
                  <div className="polaroid-card polaroid-card--inline">
                    <div className="polaroid-card__inner">
                      <img
                        src={aboutPolaroid}
                        alt="Aryan Gupta portrait"
                        className="polaroid-card__img"
                      />
                    </div>
                  </div>
                </div>

                <div className="notebook-left-footer">
                  <span className="notebook-signature">Aryan Gupta</span>
                  <div className="notebook-social-wrap">
                    <img
                      src={lanyardPin}
                      alt=""
                      aria-hidden="true"
                      className="notebook-social-pin"
                    />
                    <SocialBar variant="card" onMissingLink={onMissingLink} />
                  </div>
                </div>
              </div>

              {/* Center Spiral Rings */}
              <img
                src={notebookRings}
                alt=""
                aria-hidden="true"
                className="notebook-rings"
              />

              {/* Right Page (Bio, Skills, Experience, Education) */}
              <div className="notebook-page notebook-page--right">
                <p className="notebook-bio">
                  Hi, my name is Aryan Gupta and I am a UI/UX Designer. I enjoy growing
                  and evolving my thoughts, skills, and approaches.
                </p>

                <div className="notebook-columns">
                  <div className="notebook-col notebook-col--left">
                    <div className="notebook-block">
                      <h3 className="notebook-heading">SKILLS</h3>
                      <p className="notebook-subheading">UI/UX</p>
                      <p className="notebook-copy">
                        Tools : Figma, Adobe Illustrator
                      </p>
                    </div>

                    <div className="notebook-block">
                      <h3 className="notebook-heading">EXPERIENCE</h3>
                      <p className="notebook-subheading">UI/UX Designer</p>
                      <p className="notebook-copy">Software Incubator</p>
                      <p className="notebook-copy">2026-Present</p>
                    </div>
                  </div>

                  <div className="notebook-col notebook-col--right">
                    <div className="notebook-block notebook-block--right">
                      <h3 className="notebook-heading">EDUCATION</h3>

                      <div className="edu-item">
                        <p className="notebook-subheading">10th</p>
                        <p className="notebook-copy">Meerut Public School</p>
                        <p className="notebook-copy">Percentage : 96.3%</p>
                      </div>

                      <div className="edu-item">
                        <p className="notebook-subheading">12th</p>
                        <p className="notebook-copy">Meerut Public School</p>
                        <p className="notebook-copy">Percentage : 85%</p>
                      </div>

                      <div className="edu-item">
                        <p className="notebook-subheading">B-Tech</p>
                        <p className="notebook-copy">AKGEC, Ghaziabad</p>
                        <p className="notebook-copy">2025-Present</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inner red glow */}
              <div className="notebook-card__inset-glow" aria-hidden="true" />
            </div>
          </div>

          {/* Layer 2 (Middle): Orange Lanyard draping OVER top border of notebook */}
          <div className="lanyard-wrap" data-parallax="id-group" aria-hidden="true">
            <img src={lanyardShadow} alt="" className="lanyard-shadow" />
            <img src={lanyardStrap} alt="" className="lanyard-strap" />
          </div>

          {/* Layer 3 (Front): Desktop Tilted ID Card / Polaroid pinned over lanyard & notebook */}
          <div className="polaroid-desktop-wrap" data-parallax="id-group">
            <div className="polaroid-card">
              <div className="polaroid-card__inner">
                <img
                  src={aboutPolaroid}
                  alt="Aryan Gupta portrait"
                  className="polaroid-card__img"
                />
              </div>
            </div>
          </div>
        </div>

        {/* How I Design ? Sub-section */}
        <div className="design-process">
          <h2 className="design-process__title" data-reveal="heading">
            How I Design ?
          </h2>

          <div className="design-process__layout">
            <div className="process-pills" data-reveal="pills">
              {/* Tilted Design System pill */}
              <div className="process-pill-tilted-wrap" data-parallax="pill-tilted">
                <div className="process-pill process-pill--dark process-pill--tilted">
                  <span>Design System</span>
                </div>
              </div>

              {/* Row 1 */}
              <div className="process-pills__row process-pills__row--1">
                <div className="process-pill process-pill--light process-pill--testing">
                  <span>Testing</span>
                </div>
              </div>

              {/* Row 2 */}
              <div className="process-pills__row process-pills__row--2">
                <div className="process-pill process-pill--light process-pill--wireframing">
                  <span>Wireframing</span>
                </div>
                <div className="process-pill process-pill--dark process-pill--prototyping">
                  <span>Prototyping</span>
                </div>
                <div className="process-pill process-pill--orange process-pill--logo">
                  <span>Logo</span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="process-pills__row process-pills__row--3">
                <div className="process-pill process-pill--dark process-pill--research">
                  <span>User Research</span>
                </div>
                <div className="process-pill process-pill--light process-pill--persona">
                  <span>User Persona</span>
                </div>
                <div className="process-pill process-pill--light process-pill--flow">
                  <span>User Flow</span>
                </div>
              </div>
            </div>

            {/* Bottom-right Artist Robot */}
            <div className="artist-robot-wrap" data-parallax="artist-robot">
              <img
                src={artistRobot}
                alt="Futuristic glass artist robot holding stylus"
                className="artist-robot-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom right pink gradient fade matching Frame 9 (97:110) */}
      <div className="about-bottom-fade" aria-hidden="true" />
    </section>
  );
}
