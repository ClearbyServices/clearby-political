'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Volume2,
  VolumeX,
  Send,
  Play,
  Pause,
  Share2,
  Check,
} from 'lucide-react';

const preventContext = (e) => e.preventDefault();

/* ==========================================================================
   SINGLE SLIDE (VIDEO / CAROUSEL / IMAGE)
   ========================================================================== */
function LightboxSlide({
  item,
  index,
  total,
  isActive,
  isMuted,
  onToggleMute,
  onAutoMute,
  initialSlide = 0,
  onClose,
}) {
  const videoRef = useRef(null);
  const mutedRef = useRef(isMuted);
  const slideRef = useRef(null);

  const [slideIdx, setSlideIdx] = useState(initialSlide);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  const isVideo = Boolean(item.video);
  const slides =
    Array.isArray(item.slides) && item.slides.length > 1 ? item.slides : null;
  const isReel = item.format === '9:16' || item.type === 'Reels';
  const slideCount = slides?.length || 0;

  useEffect(() => {
    if (videoRef.current?.error) setFailed(true);
  }, []);

  useEffect(() => {
    if (slideRef.current) slideRef.current.inert = !isActive;
  }, [isActive]);

  useEffect(() => {
    if (!isActive || !slideCount) return;
    const onKey = (e) => {
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (dir) setSlideIdx((s) => (s + dir + slideCount) % slideCount);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isActive, slideCount]);

  // Keep ref in sync so active-slide playback reads latest mute preference
  useEffect(() => {
    mutedRef.current = isMuted;
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Play when active, pause when scrolled away
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    if (isActive) {
      setIsPaused(false);
      v.muted = mutedRef.current;
      v.play().catch((err) => {
        if (err?.name === 'NotAllowedError') {
          v.muted = true;
          mutedRef.current = true;
          onAutoMute?.();
          v.play().catch(() => {});
        }
      });
    } else {
      v.pause();
    }
  }, [isActive, onAutoMute]);

  const togglePlayPause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPaused(false);
    } else {
      v.pause();
      setIsPaused(true);
    }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
    setProgress(ratio * 100);
  };

  const handleShare = async (e) => {
    e.stopPropagation();
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const title = item.title || `Clearby Political — ${item.type}`;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const stepSlide = (e, dir) => {
    e.stopPropagation();
    if (!slides) return;
    setSlideIdx((s) => (s + dir + slides.length) % slides.length);
  };

  return (
    <div ref={slideRef} className="lb-slide" data-idx={index}>
      <div
        className={`lb-frame ${isReel ? 'is-reel' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          if (isVideo) togglePlayPause();
        }}
        onContextMenu={preventContext}
      >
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
              onError={() => setFailed(true)}
              onPlay={() => setIsPaused(false)}
              onPause={() => setIsPaused(true)}
              playsInline
              loop
              preload="metadata"
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              disableRemotePlayback
              onTimeUpdate={handleTimeUpdate}
              onContextMenu={preventContext}
              className="lb-media"
            />

            {isPaused && (
              <div className="lb-pause-indicator" aria-hidden="true">
                <Play size={34} fill="currentColor" />
              </div>
            )}

            <div
              className="lb-progress-track"
              onClick={handleSeek}
              role="slider"
              aria-label="Seek video"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <div
                className="lb-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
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
              onClick={(e) => stepSlide(e, -1)}
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="ws-slide-arrow right"
              onClick={(e) => stepSlide(e, 1)}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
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
            draggable={false}
            onContextMenu={preventContext}
            className="lb-media is-contain"
          />
        )}

        {/* Top-Left Format & Counter Badge */}
        <span className="ws-badge">
          {item.format?.toUpperCase() || item.type} · {index + 1}/{total}
        </span>

        {/* Right-Side Instagram-Style Action Rail */}
        <div className="lb-actions" onClick={(e) => e.stopPropagation()}>
          {isVideo && !failed && (
            <>
              <button
                type="button"
                className="ws-act-btn"
                onClick={togglePlayPause}
                aria-label={isPaused ? 'Play video' : 'Pause video'}
              >
                {isPaused ? <Play size={19} /> : <Pause size={19} />}
                <span>{isPaused ? 'Play' : 'Pause'}</span>
              </button>

              <button
                type="button"
                className="ws-act-btn"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                <span>{isMuted ? 'Sound' : 'Mute'}</span>
              </button>
            </>
          )}

          <button
            type="button"
            className="ws-act-btn"
            onClick={handleShare}
            aria-label="Share creative"
          >
            {copied ? <Check size={19} /> : <Share2 size={19} />}
            <span>{copied ? 'Copied' : 'Share'}</span>
          </button>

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

        {/* Bottom Caption */}
        {(item.title || item.tag) && (
          <div className="lb-overlay-cap">
            {item.tag && <small>{item.tag}</small>}
            {item.title && <strong>{item.title}</strong>}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   FULLSCREEN VERTICAL SNAP-SCROLL LIGHTBOX
   ========================================================================== */
export default function ReelsLightbox({
  items,
  startIndex = 0,
  initialSlide = 0,
  onClose,
}) {
  const feedRef = useRef(null);
  const closeRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(startIndex);
  const [isMuted, setIsMuted] = useState(false);

  const handleAutoMute = useCallback(() => setIsMuted(true), []);

  const scrollToIdx = useCallback(
    (idx, behavior = 'smooth') => {
      const container = feedRef.current;
      if (!container) return;
      const clamped = Math.max(0, Math.min(items.length - 1, idx));
      container.scrollTo({
        top: clamped * container.clientHeight,
        behavior: behavior === 'instant' ? 'auto' : 'smooth',
      });
    },
    [items.length]
  );

  // Jump immediately to the clicked item on open
  useEffect(() => {
    scrollToIdx(startIndex, 'instant');
  }, [startIndex, scrollToIdx]);

  // Lock background page scroll once while lightbox is mounted
  useEffect(() => {
    if (!items?.length) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [items?.length]);

  // Track active slide on vertical scroll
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

  // Keyboard navigation (Escape, Up/Down, Left/Right)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      const isCarousel = items[activeIdx]?.slides?.length > 1;
      if (isCarousel && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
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
    return () => document.removeEventListener('keydown', onKey);
  }, [activeIdx, items, onClose, scrollToIdx]);

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  if (!Array.isArray(items) || items.length === 0) return null;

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
        ref={closeRef}
        className="lb-btn lb-close"
        onClick={onClose}
        aria-label="Close"
      >
        <X size={22} />
      </button>

      {items.length > 1 && (
        <div className="lb-desk-nav" onClick={(e) => e.stopPropagation()}>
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
            onAutoMute={handleAutoMute}
            initialSlide={i === startIndex ? initialSlide : 0}
            onClose={onClose}
          />
        ))}
      </div>
    </div>
  );
}