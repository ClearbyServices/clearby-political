'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Maximize2,
  Layers,
  Send,
  Play,
} from 'lucide-react';
import { WORK, WORK_FILTERS } from '../app/data';
import ReelsLightbox from './ReelsLightbox';

const SHELF_META = {
  Reels: {
    label: '9:16 Vertical Reels',
    sub: 'Short-form mobile reels built for Instagram, YouTube Shorts & WhatsApp.',
  },
  Videos: {
    label: '16:9 Campaign Films & Videos',
    sub: 'Documentaries, party anthems, biographies & LED van commercials.',
  },
  'Post Designs': {
    label: '4:5 Social Media Post Designs',
    sub: 'High-recall announcements, festival greetings & voter infographics.',
  },
  Carousels: {
    label: '4:5 Multi-Slide Carousels',
    sub: 'Swipeable progress reports and manifesto breakdowns.',
  },
  Banners: {
    label: 'Custom Banners & Hoardings',
    sub: 'Wide-format flex, hoardings & social cover creatives.',
  },
};

const preventContext = (e) => e.preventDefault();

function getFormatClass(item) {
  if (item.format === '9:16' || item.type === 'Reels') return 'fmt-reel';
  if (item.format === '16:9' || item.type === 'Videos') return 'fmt-video';
  if (item.format === 'banner' || item.type === 'Banners') return 'fmt-banner';
  return 'fmt-post';
}

/* ==========================================================================
   SINGLE WORK CARD (REEL / VIDEO / CAROUSEL / IMAGE)
   ========================================================================== */
function WorkCard({
  item,
  onOpen,
  isLightboxOpen = false,
  index = 0,
  total = 1,
}) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const mutedRef = useRef(true);

  const [isMuted, setIsMuted] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  const isVideo = Boolean(item.video);
  const slides =
    Array.isArray(item.slides) && item.slides.length > 1 ? item.slides : null;
  const formatClass = getFormatClass(item);
  const hasMeta = !isVideo && (item.tag || item.title);

  useEffect(() => {
    mutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (videoRef.current?.error) setFailed(true);
  }, []);

  useEffect(() => {
    const muteSelf = (e) => {
      const video = videoRef.current;
      if (!video || e.detail === video) return;
      video.muted = true;
      mutedRef.current = true;
      setIsMuted(true);
    };
    window.addEventListener('ws:unmute', muteSelf);
    return () => window.removeEventListener('ws:unmute', muteSelf);
  }, []);

  // Auto-play when visible; pause when scrolled away or when lightbox is open
  useEffect(() => {
    if (!isVideo || !cardRef.current || !videoRef.current) return;
    const videoEl = videoRef.current;

    if (isLightboxOpen) {
      videoEl.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.muted = mutedRef.current;
          videoEl.play().catch(() => {
            videoEl.muted = true;
            mutedRef.current = true;
            setIsMuted(true);
            videoEl.play().catch(() => {});
          });
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [isVideo, isLightboxOpen]);

  const toggleMute = (e) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent('ws:unmute', { detail: videoRef.current }));
    }
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const stepSlide = (e, dir) => {
    e.stopPropagation();
    if (!slides) return;
    setSlideIdx((prev) => (prev + dir + slides.length) % slides.length);
  };

  return (
    <article
      ref={cardRef}
      className={`ws-card ${formatClass}`}
      onContextMenu={preventContext}
    >
      <div className="ws-media">
        <button
          type="button"
          className="ws-open"
          onClick={() => onOpen(slideIdx)}
          aria-label={item.title ? `Open ${item.title}` : `Open ${item.type}`}
        />
        {/* Media Layer */}
        {isVideo && failed ? (
          <p className="ws-missing">Preview unavailable</p>
        ) : isVideo ? (
          <>
            <video
              ref={videoRef}
              src={item.video}
              poster={item.src}
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              disableRemotePlayback
              onError={() => setFailed(true)}
              onContextMenu={preventContext}
              className="ws-video"
            />
            <span className="ws-play-hint" aria-hidden="true">
              <Play size={22} fill="currentColor" />
            </span>
          </>
        ) : slides ? (
          <>
            <img
              src={slides[slideIdx]}
              alt={`${item.title || 'Carousel'} — Slide ${slideIdx + 1}`}
              loading="lazy"
              draggable={false}
              onContextMenu={preventContext}
              className="ws-img"
            />
            <button
              type="button"
              className="ws-slide-arrow left"
              onClick={(e) => stepSlide(e, -1)}
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="ws-slide-arrow right"
              onClick={(e) => stepSlide(e, 1)}
              aria-label="Next slide"
            >
              <ChevronRight size={16} />
            </button>
            <div className="ws-slide-dots" onClick={(e) => e.stopPropagation()}>
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`ws-dot ${i === slideIdx ? 'active' : ''}`}
                  onClick={() => setSlideIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </>
        ) : (
          <img
            src={item.src}
            alt={item.title || item.type}
            loading="lazy"
            draggable={false}
            onContextMenu={preventContext}
            className={`ws-img ${formatClass === 'fmt-banner' ? 'is-banner' : ''}`}
          />
        )}

        {/* Top-Left Format Badge */}
        <span className="ws-badge">
          {slides ? (
            <>
              <Layers size={12} /> {slideIdx + 1}/{slides.length}
              <span className="ws-mobile-counter">
                {' '}· {index + 1}/{total}
              </span>
            </>
          ) : (
            <>
              {item.format?.toUpperCase() || item.type}
              <span className="ws-mobile-counter">
                {' '}· {index + 1}/{total}
              </span>
            </>
          )}
        </span>

        {/* Top-Right Quick Action */}
        <div className="ws-top-right">
          {isVideo && !failed ? (
            <button
              type="button"
              className="ws-icon-btn"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          ) : (
            <span className="ws-icon-btn" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          )}
        </div>

        {/* Mobile Floating Action Rail */}
        <div className="ws-mobile-actions" onClick={(e) => e.stopPropagation()}>
          {isVideo && !failed && (
            <button
              type="button"
              className="ws-act-btn"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              <span>{isMuted ? 'Sound' : 'Mute'}</span>
            </button>
          )}
          <button
            type="button"
            className="ws-act-btn"
            onClick={() => onOpen(slideIdx)}
            aria-label="Fullscreen view"
          >
            <Maximize2 size={19} />
            <span>Full</span>
          </button>
          <Link
            href="/contact"
            className="ws-act-btn is-primary"
            aria-label="Request similar creative"
          >
            <Send size={18} />
            <span>Enquire</span>
          </Link>
        </div>
      </div>

      {/* Desktop Footer */}
      <div className="ws-footer">
        {hasMeta && (
          <div className="ws-meta">
            {item.tag && <small>{item.tag}</small>}
            {item.title && <h3>{item.title}</h3>}
          </div>
        )}
        <button
          type="button"
          className="ws-cta"
          onClick={() => onOpen(slideIdx)}
        >
          {isVideo ? 'Watch Full' : slides ? 'View Carousel' : 'View Design'}
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}

/* ==========================================================================
   CATEGORY SHELF (HORIZONTAL TRACK ON DESKTOP, VERTICAL FEED ON MOBILE)
   ========================================================================== */
function FormatShelf({ type, items, onSelectItem, isLightboxOpen }) {
  const rowRef = useRef(null);
  const [navState, setNavState] = useState({
    overflow: false,
    canPrev: false,
    canNext: false,
  });
  const meta = SHELF_META[type] || { label: type, sub: '' };

  const syncNav = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const overflow = el.scrollWidth > el.clientWidth + 4;
    const canPrev = el.scrollLeft > 4;
    const canNext = el.scrollLeft < el.scrollWidth - el.clientWidth - 4;
    setNavState((prev) =>
      prev.overflow === overflow &&
      prev.canPrev === canPrev &&
      prev.canNext === canNext
        ? prev
        : { overflow, canPrev, canNext }
    );
  }, []);

  useEffect(() => {
    syncNav();
    const el = rowRef.current;
    if (!el) return;
    el.addEventListener('scroll', syncNav, { passive: true });
    window.addEventListener('resize', syncNav);
    return () => {
      el.removeEventListener('scroll', syncNav);
      window.removeEventListener('resize', syncNav);
    };
  }, [syncNav, items.length]);

  const scrollRow = (dir) => {
    const el = rowRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <div className="ws-shelf">
      <div className="ws-shelf-head">
        <div>
          <div className="ws-shelf-title-row">
            <h3>{meta.label}</h3>
            <span className="ws-shelf-count">{items.length}</span>
          </div>
          {meta.sub && <p>{meta.sub}</p>}
          {items.length > 1 && (
            <span className="ws-mobile-swipe-hint">Swipe up for next ↑</span>
          )}
        </div>

        {navState.overflow && (
          <div className="work-nav" aria-label={`Scroll ${meta.label}`}>
            <button
              type="button"
              className="work-nav-btn"
              onClick={() => scrollRow('prev')}
              disabled={!navState.canPrev}
              aria-label={`Previous ${type}`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="work-nav-btn"
              onClick={() => scrollRow('next')}
              disabled={!navState.canNext}
              aria-label={`Next ${type}`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      <div ref={rowRef} className="ws-track ws-mobile-feed no-scrollbar">
        {items.map((item, idx) => (
          <WorkCard
            key={item.id || item.video || item.src || `${item.type}-${idx}`}
            item={item}
            index={idx}
            total={items.length}
            isLightboxOpen={isLightboxOpen}
            onOpen={(initialSlide = 0) => onSelectItem(items, idx, initialSlide)}
          />
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   MAIN WORK SHOWCASE SECTION
   ========================================================================== */
export default function WorkShowcase() {
  const filters =
    Array.isArray(WORK_FILTERS) && WORK_FILTERS.length > 0
      ? WORK_FILTERS
      : ['All', 'Reels', 'Videos', 'Post Designs', 'Carousels', 'Banners'];
  const allWork = Array.isArray(WORK) ? WORK : [];

  const [filter, setFilter] = useState('All');
  const [lightboxState, setLightboxState] = useState(null);

  const isLightboxOpen = Boolean(lightboxState);
  const visibleItems =
    filter === 'All' ? allWork : allWork.filter((w) => w.type === filter);
  const shelfOrder = filters.filter((f) => f !== 'All');

  const openLightbox = (items, index, initialSlide = 0) => {
    setLightboxState({ items, index, initialSlide });
  };

  const close = useCallback(() => {
    setLightboxState(null);
  }, []);

  return (
    <section id="work" className="work-sec" onContextMenu={preventContext}>
      <div className="wrap">
        <div className="work-head">
          <span className="work-eyebrow">CAMPAIGN PORTFOLIO</span>
          <h2>Our Creative Work</h2>
          <p>
            9:16 reels, 16:9 campaign films, 4:5 social posts, multi-slide
            carousels, and election banners built for voter recall.
          </p>
        </div>

        <div
          className="work-filters no-scrollbar"
          role="group"
          aria-label="Filter work"
        >
          {filters.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                className={`work-pill ${active ? 'on' : ''}`}
                onClick={() => {
                  setFilter(f);
                  setLightboxState(null);
                }}
              >
                {active && (
                  <motion.span
                    layoutId="workFilterPill"
                    className="work-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="work-pill-label">{f}</span>
              </button>
            );
          })}
        </div>

        {filter === 'All' ? (
          <div className="ws-shelves">
            {shelfOrder.map((type) => {
              const group = allWork.filter((w) => w.type === type);
              if (!group.length) return null;
              return (
                <FormatShelf
                  key={type}
                  type={type}
                  items={group}
                  isLightboxOpen={isLightboxOpen}
                  onSelectItem={openLightbox}
                />
              );
            })}
          </div>
        ) : (
          <div
            className={`ws-grid ws-grid-${filter
              .toLowerCase()
              .replace(/\s+/g, '-')} ws-mobile-feed no-scrollbar`}
          >
            {visibleItems.map((item, i) => (
              <WorkCard
                key={item.id || item.video || item.src || `${item.type}-${i}`}
                item={item}
                index={i}
                total={visibleItems.length}
                isLightboxOpen={isLightboxOpen}
                onOpen={(initialSlide = 0) =>
                  openLightbox(visibleItems, i, initialSlide)
                }
              />
            ))}
          </div>
        )}
      </div>

      {lightboxState && lightboxState.items.length > 0 && (
        <ReelsLightbox
          items={lightboxState.items}
          startIndex={lightboxState.index}
          initialSlide={lightboxState.initialSlide}
          onClose={close}
        />
      )}
    </section>
  );
}