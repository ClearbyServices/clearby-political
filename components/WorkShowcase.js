'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { WORK, WORK_FILTERS } from '../app/data';

const ratioOf = (t) => (t === 'Reels' ? '9 / 16' : t === 'Videos' ? '16 / 9' : '4 / 5');

function WorkCard({ item, onOpen }) {
  const vref = useRef(null);
  const play = () => vref.current?.play().catch(() => {});
  const stop = () => {
    if (vref.current) {
      vref.current.pause();
      vref.current.currentTime = 0;
    }
  };

  return (
    <motion.button
      type="button"
      className="work-card"
      style={{ aspectRatio: ratioOf(item.type) }}
      onClick={onOpen}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.3 }}
      aria-label={`Open ${item.title}`}
    >
      <img src={item.src} alt={item.title} loading="lazy" />
      {item.video && (
        <video ref={vref} src={item.video} muted loop playsInline preload="none" />
      )}
      {item.video && (
        <span className="work-play">
          <Play size={16} fill="currentColor" />
        </span>
      )}
      <span className="work-scrim" />
      <span className="work-meta">
        <small>{item.tag}</small>
        <strong>{item.title}</strong>
      </span>
    </motion.button>
  );
}

export default function WorkShowcase() {
  const filters = Array.isArray(WORK_FILTERS) && WORK_FILTERS.length > 0
    ? WORK_FILTERS
    : ['All', 'Post Designs', 'Reels', 'Videos'];
  const allWork = Array.isArray(WORK) ? WORK : [];

  const [filter, setFilter] = useState('All');
  const [openIdx, setOpenIdx] = useState(null);

  const items = filter === 'All' ? allWork : allWork.filter((w) => w.type === filter);
  const current = openIdx !== null && items[openIdx] ? items[openIdx] : null;

  const close = useCallback(() => setOpenIdx(null), []);
  const next = useCallback(() => {
    if (!items.length) return;
    setOpenIdx((i) => ((i ?? 0) + 1) % items.length);
  }, [items.length]);
  const prev = useCallback(() => {
    if (!items.length) return;
    setOpenIdx((i) => (((i ?? 0) - 1) + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIdx, close, next, prev]);

  return (
    <section id="work" className="work-sec">
      <div className="wrap">
        <div className="work-head">
          <h2>Our Creative Work</h2>
          <p>Post designs, reels and campaign films, built for the feed and approved by the client before they go live.</p>
        </div>

        <div className="work-filters" role="tablist" aria-label="Filter work">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`work-pill ${filter === f ? 'on' : ''}`}
              onClick={() => {
                setFilter(f);
                setOpenIdx(null);
              }}
            >
              {filter === f && (
                <motion.span
                  layoutId="work-pill"
                  className="work-pill-bg"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span>{f}</span>
            </button>
          ))}
        </div>

        <div className="work-grid">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <WorkCard key={item.title} item={item} onOpen={() => setOpenIdx(i)} />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {current && (
        <div className="lb" onClick={close} role="dialog" aria-modal="true" aria-label={current.title}>
          <button className="lb-btn lb-close" onClick={close} aria-label="Close">
            <X size={22} />
          </button>
          {items.length > 1 && (
            <>
              <button
                className="lb-btn lb-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous"
              >
                <ArrowLeft size={22} />
              </button>
              <button
                className="lb-btn lb-next"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next"
              >
                <ArrowRight size={22} />
              </button>
            </>
          )}
          <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
            {current.video ? (
              <video key={current.video} src={current.video} poster={current.src} controls autoPlay playsInline loop />
            ) : (
              <img src={current.src} alt={current.title} />
            )}
            <div className="lb-cap">
              <strong>{current.title}</strong>
              <small>
                {current.tag} · {openIdx + 1} / {items.length}
              </small>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}