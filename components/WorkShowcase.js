'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Volume2,
  VolumeX,
  Maximize2,
  Layers,
  Send,
} from 'lucide-react';
import { WORK, WORK_FILTERS } from '../app/data';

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

function WorkCard({ item, onOpen, index = 0, total = 1 }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);

  const isVideo = Boolean(item.video);
  const slides =
    Array.isArray(item.slides) && item.slides.length > 1 ? item.slides : null;
  const formatClass = getFormatClass(item);
  const hasMeta = !isVideo && (item.tag || item.title);

  useEffect(() => {
    if (!isVideo || !cardRef.current || !videoRef.current) return;
    const videoEl = videoRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.muted = isMuted;
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [isVideo, isMuted]);

  const toggleMute = (e) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      videoRef.current.play().catch(() => {});
    }
  };

  const stepSlide = (e, dir) => {
    e.stopPropagation();
    if (!slides) return;
    setSlideIdx((prev) => (prev + dir + slides.length) % slides.length);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      className={`ws-card ${formatClass}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.24 }}
      onContextMenu={preventContext}
    >
      <div
        className="ws-media"
        onClick={() => onOpen(slideIdx)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(slideIdx);
          }
        }}
        aria-label={item.title ? `Open ${item.title}` : `Open ${item.type}`}
      >
        {isVideo ? (
          <video
            ref={videoRef}
            src={item.video}
            poster={item.src}
            muted={isMuted}
            autoPlay
            loop
            playsInline
            preload="none"
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            disableRemotePlayback
            onContextMenu={preventContext}
            className="ws-video"
          />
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

        <div className="ws-top-right">
          {isVideo ? (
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

        <div className="ws-mobile-actions" onClick={(e) => e.stopPropagation()}>
          {isVideo && (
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
    </motion.article>
  );
}

/* Single slide inside the Fullscreen Vertical Feed Lightbox */
function LightboxSlide({
  item,
  index,
  total,
  isActive,
  isMuted,
  onToggleMute,
  initialSlide = 0,
  onClose,
}) {
  const videoRef = useRef(null);
  const [slideIdx, setSlideIdx] = useState(initialSlide);
  const isVideo = Boolean(item.video);
  const slides =
    Array.isArray(item.slides) && item.slides.length > 1 ? item.slides : null;
  const isReel = item.format === '9:16' || item.type === 'Reels';

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = isMuted;
    if (isActive) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isActive, isMuted]);

  return (
    <div className="lb-slide" data-idx={index}>
      <div
        className={`lb-frame ${isReel ? 'is-reel' : ''}`}
        onClick={(e) => e.stopPropagation()}
        onContextMenu={preventContext}
      >
        {isVideo ? (
          <video
            ref={videoRef}
            src={item.video}
            poster={item.src}
            muted={isMuted}
            controls
            playsInline
            loop
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            disableRemotePlayback
            onContextMenu={preventContext}
            className="lb-media"
          />
        ) : slides ? (
          <>
            <img
              src={slides[slideIdx]}
              alt={`${item.title || 'Carousel'} — Slide ${slideIdx + 1}`}
              draggable={false}
              onContextMenu={preventContext}
              className="lb-media is-contain"
            />
            <button
              type="button"
              className="ws-slide-arrow left"
              onClick={() =>
                setSlideIdx((s) => (s - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="ws-slide-arrow right"
              onClick={() => setSlideIdx((s) => (s + 1) % slides.length)}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
            <div className="ws-slide-dots">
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
            draggable={false}
            onContextMenu={preventContext}
            className="lb-media is-contain"
          />
        )}

        {/* Top-Left Counter */}
        <span className="ws-badge">
          {item.format?.toUpperCase() || item.type} · {index + 1}/{total}
        </span>

        {/* Floating Action Rail (Desktop + Laptop + Mobile) */}
        <div className="lb-actions">
          {isVideo && (
            <button
              type="button"
              className="ws-act-btn"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              <span>{isMuted ? 'Sound' : 'Mute'}</span>
            </button>
          )}
          <Link
            href="/contact"
            className="ws-act-btn is-primary"
            onClick={onClose}
            aria-label="Request similar"
          >
            <Send size={18} />
            <span>Enquire</span>
          </Link>
        </div>

        {/* Bottom Caption (Non-video items only) */}
        {!isVideo && (item.title || item.tag) && (
          <div className="lb-overlay-cap">
            {item.tag && <small>{item.tag}</small>}
            {item.title && <strong>{item.title}</strong>}
          </div>
        )}
      </div>
    </div>
  );
}

/* Fullscreen Vertical Snap-Scroll Lightbox (Same Insta/YT experience on Desktop & Mobile) */
function LightboxFeed({ items, startIndex, initialSlide, onClose }) {
  const feedRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(startIndex);
  const [isMuted, setIsMuted] = useState(false);

  const scrollToIdx = useCallback(
    (idx, behavior = 'smooth') => {
      const container = feedRef.current;
      if (!container) return;
      const clamped = Math.max(0, Math.min(items.length - 1, idx));
      const target = container.children[clamped];
      if (target) target.scrollIntoView({ behavior, block: 'start' });
    },
    [items.length]
  );

  // Jump immediately to the clicked item on open
  useEffect(() => {
    scrollToIdx(startIndex, 'instant');
  }, [startIndex, scrollToIdx]);

  // Track which slide is currently active
  useEffect(() => {
    const container = feedRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-idx'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { root: container, threshold: 0.6 }
    );

    Array.from(container.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [items.length]);

  // Keyboard navigation + body scroll lock
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToIdx(activeIdx + 1);
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToIdx(activeIdx - 1);
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIdx, onClose, scrollToIdx]);

  return (
    <div
      className="lb lb-feed-backdrop"
      onClick={onClose}
      onContextMenu={preventContext}
      role="dialog"
      aria-modal="true"
      aria-label="Creative showcase viewer"
    >
      <button
        type="button"
        className="lb-btn lb-close"
        onClick={onClose}
        aria-label="Close"
      >
        <X size={22} />
      </button>

      {/* Desktop Up / Down Reel Navigation */}
      {items.length > 1 && (
        <div
          className="lb-desk-nav"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="lb-btn"
            onClick={() => scrollToIdx(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Previous"
          >
            <ChevronUp size={22} />
          </button>
          <button
            type="button"
            className="lb-btn"
            onClick={() => scrollToIdx(activeIdx + 1)}
            disabled={activeIdx === items.length - 1}
            aria-label="Next"
          >
            <ChevronDown size={22} />
          </button>
        </div>
      )}

      <div ref={feedRef} className="lb-feed no-scrollbar">
        {items.map((item, i) => (
          <LightboxSlide
            key={item.id || item.video || item.src || `${item.type}-${i}`}
            item={item}
            index={i}
            total={items.length}
            isActive={i === activeIdx}
            isMuted={isMuted}
            onToggleMute={() => setIsMuted((m) => !m)}
            initialSlide={i === startIndex ? initialSlide : 0}
            onClose={onClose}
          />
        ))}
      </div>
    </div>
  );
}

function FormatShelf({ type, items, onSelectItem }) {
  const rowRef = useRef(null);
  const meta = SHELF_META[type] || { label: type, sub: '' };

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
          <span className="ws-mobile-swipe-hint">Swipe up for next ↑</span>
        </div>

        <div className="work-nav" aria-label={`Scroll ${meta.label}`}>
          <button
            type="button"
            className="work-nav-btn"
            onClick={() => scrollRow('prev')}
            aria-label={`Previous ${type}`}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="work-nav-btn"
            onClick={() => scrollRow('next')}
            aria-label={`Next ${type}`}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div ref={rowRef} className="ws-track ws-mobile-feed no-scrollbar">
        {items.map((item, idx) => (
          <WorkCard
            key={item.id || item.video || item.src || `${item.type}-${idx}`}
            item={item}
            index={idx}
            total={items.length}
            onOpen={(initialSlide = 0) => onSelectItem(item, initialSlide)}
          />
        ))}
      </div>
    </div>
  );
}

export default function WorkShowcase() {
  const filters =
    Array.isArray(WORK_FILTERS) && WORK_FILTERS.length > 0
      ? WORK_FILTERS
      : ['All', 'Reels', 'Videos', 'Post Designs', 'Carousels', 'Banners'];
  const allWork = Array.isArray(WORK) ? WORK : [];

  const [filter, setFilter] = useState('All');
  const [openIdx, setOpenIdx] = useState(null);
  const [lbSlide, setLbSlide] = useState(0);

  const visibleItems =
    filter === 'All' ? allWork : allWork.filter((w) => w.type === filter);
  const shelfOrder = filters.filter((f) => f !== 'All');

  const openByItem = (item, initialSlide = 0) => {
    const idx = visibleItems.findIndex(
      (w) =>
        (w.id && w.id === item.id) ||
        (w.video && w.video === item.video) ||
        (w.src && w.src === item.src)
    );
    if (idx !== -1) {
      setLbSlide(initialSlide);
      setOpenIdx(idx);
    }
  };

  const close = useCallback(() => {
    setOpenIdx(null);
    setLbSlide(0);
  }, []);

  return (
    <section
      id="work"
      className="work-sec"
      onContextMenu={preventContext}
    >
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
          role="tablist"
          aria-label="Filter work"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={`work-pill ${filter === f ? 'on' : ''}`}
              onClick={() => {
                setFilter(f);
                setOpenIdx(null);
              }}
            >
              <span>{f}</span>
            </button>
          ))}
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
                  onSelectItem={openByItem}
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
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, i) => (
                <WorkCard
                  key={item.id || item.video || item.src || `${item.type}-${i}`}
                  item={item}
                  index={i}
                  total={visibleItems.length}
                  onOpen={(initialSlide = 0) => {
                    setLbSlide(initialSlide);
                    setOpenIdx(i);
                  }}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {openIdx !== null && visibleItems.length > 0 && (
        <LightboxFeed
          items={visibleItems}
          startIndex={openIdx}
          initialSlide={lbSlide}
          onClose={close}
        />
      )}
    </section>
  );
}