import React, { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HeroSection from './sections/HeroSection';
import FeaturedWorkSection from './sections/FeaturedWorkSection';
import AboutSection from './sections/AboutSection';
import FooterSection from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const appRef = useRef(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  const handleNavigate = useCallback((target) => {
    const el = target === '#home' ? 0 : document.querySelector(target);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else if (el === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis = null;
    let tickHandler = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      tickHandler = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickHandler);
      gsap.ticker.lagSmoothing(0);
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Subtle entrance for hero elements on initial load
        gsap.from('.hero-name', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.from('.hero-role', {
          y: 24,
          opacity: 0,
          duration: 0.9,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.from('.hero-visual', {
          y: 36,
          scale: 0.98,
          opacity: 0,
          duration: 1.05,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.from('.hero-bottom-bar', {
          y: 20,
          opacity: 0,
          duration: 0.85,
          delay: 0.25,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        // Scroll-triggered reveal animations
        gsap.utils.toArray('[data-reveal="badge"]').forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        gsap.utils.toArray('[data-reveal="case-card"]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          });
        });

        gsap.utils.toArray('[data-reveal="heading"]').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        gsap.from('.process-pill', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.process-pills',
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Desktop & Laptop multi-layer scroll parallax
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-parallax="hero-name"]', {
          y: 55,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to('[data-parallax="hero-role"]', {
          y: 85,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to('[data-parallax="hero-robot"]', {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });

        gsap.to('[data-parallax="curve-featured"]', {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: '.featured-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });

        gsap.to('[data-parallax="kosh-mockup"]', {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '.case-card',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to('[data-parallax="curve-about"]', {
          y: -44,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });

        gsap.to('[data-parallax="curve-orange"]', {
          y: 42,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });

        gsap.fromTo(
          '[data-parallax="notebook"]',
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: '.notebook-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '[data-parallax="id-group"]',
          { y: 12 },
          {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: '.notebook-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '[data-parallax="pill-tilted"]',
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: '.design-process',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '[data-parallax="artist-robot"]',
          { y: 36 },
          {
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: '.design-process',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '[data-parallax="watermark"]',
          { y: 34 },
          {
            y: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '.footer-section',
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.8,
            },
          }
        );
      });
    }, appRef);

    return () => {
      ctx.revert();
      mm.revert();
      if (tickHandler) {
        gsap.ticker.remove(tickHandler);
      }
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <div ref={appRef} className="portfolio-shell">
      <main>
        <HeroSection onNavigate={handleNavigate} onMissingLink={showToast} />
        <FeaturedWorkSection />
        <AboutSection onMissingLink={showToast} />
      </main>
      <FooterSection onNavigate={handleNavigate} onMissingLink={showToast} />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
