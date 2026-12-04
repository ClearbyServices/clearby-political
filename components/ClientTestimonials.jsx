'use client';
import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const INITIAL_DELAY_MS = 500;
const AUTO_SCROLL_INTERVAL_MS = 1400;
const MANUAL_PAUSE_MS = 2200;

export const ClientTestimonials = ({ testimonials = [] }) => {
  const [active, setActive] = useState(0);
  const [failedImages, setFailedImages] = useState({});
  const [isPaused, setIsPaused] = useState(false);
  const [manualCooldown, setManualCooldown] = useState(false);

  const scrollWrapRef = useRef(null);
  const cardRefs = useRef([]);
  const hasMounted = useRef(false);
  const cooldownTimerRef = useRef(null);

  const triggerManualCooldown = useCallback(() => {
    setManualCooldown(true);
    if (cooldownTimerRef.current) {
      clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = setTimeout(() => {
      setManualCooldown(false);
    }, MANUAL_PAUSE_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current) {
        clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const frameId = requestAnimationFrame(() => {
      const wrap = scrollWrapRef.current;
      const card = cardRefs.current[active];
      if (!wrap || !card) return;

      const targetLeft =
        card.offsetLeft - wrap.clientWidth / 2 + card.clientWidth / 2;
      const maxScrollLeft = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
      const clampedLeft = Math.min(Math.max(0, targetLeft), maxScrollLeft);

      wrap.scrollTo({
        left: clampedLeft,
        behavior: "smooth",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [active]);

  const handleNext = useCallback(() => {
    if (!testimonials.length) return;
    triggerManualCooldown();
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length, triggerManualCooldown]);

  const handlePrev = useCallback(() => {
    if (!testimonials.length) return;
    triggerManualCooldown();
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length, triggerManualCooldown]);

  const handleSelectCard = useCallback(
    (index) => {
      triggerManualCooldown();
      setActive(index);
    },
    [triggerManualCooldown]
  );

  useEffect(() => {
    if (!testimonials.length || isPaused || manualCooldown) return;

    let intervalId = null;
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setActive((prev) => (prev + 1) % testimonials.length);
      }, AUTO_SCROLL_INTERVAL_MS);
    }, INITIAL_DELAY_MS);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [testimonials.length, isPaused, manualCooldown]);

  const handleImageError = (index) => {
    setFailedImages((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <section id="clients" className="clients-showcase">
      <div className="wrap clients-header">
        <h2>Our Clients</h2>
        <p>
          See how our digital strategy, branding, and execution support successful campaigns.
        </p>
      </div>

      <div
        ref={scrollWrapRef}
        className="clients-scroll-wrap no-scrollbar"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div className="clients-track">
          {testimonials.map((testimonial, index) => {
            const isActive = active === index;
            const hasBrokenImg = Boolean(failedImages[index]);

            return (
              <motion.div
                key={`${testimonial.name}-${index}`}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                onClick={() => handleSelectCard(index)}
                className={`client-slide-card ${isActive ? "is-active" : ""}`}
                layout
              >
                <div className="client-portrait-box">
                  {!hasBrokenImg && testimonial.src ? (
                    <img
                      src={testimonial.src}
                      alt={testimonial.name}
                      onError={() => handleImageError(index)}
                    />
                  ) : (
                    <div className="client-portrait-fallback" aria-hidden="true">
                      <span>{testimonial.name?.charAt(0) || "C"}</span>
                    </div>
                  )}
                </div>

                <div className="client-scrim" aria-hidden="true" />

                <div className="client-meta">
                  <h3>{testimonial.name}</h3>
                  {testimonial.role && <p>{testimonial.role}</p>}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="clients-nav">
        <button
          type="button"
          onClick={handlePrev}
          className="clients-nav-btn"
          aria-label="Previous client"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="clients-nav-btn"
          aria-label="Next client"
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};