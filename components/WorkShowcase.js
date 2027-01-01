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
  ExternalLink,
  Eye,
  Heart,
  Music2,
  MessageCircle,
  Bookmark,
  MoreHorizontal,
} from 'lucide-react';
import { WORK, WORK_FILTERS } from '../app/data';
import ReelsLightbox from './ReelsLightbox';

/* ==========================================================================
   SHELF METADATA & HELPERS
   ========================================================================== */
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

function YouTubeIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 24 17" fill="none" aria-hidden="true">
      <rect width="24" height="17" rx="4.5" fill="#FF0000" />
      <path d="M9.8 12.1V4.9L16 8.5L9.8 12.1Z" fill="#FFFFFF" />
    </svg>
  );
}

/* ==========================================================================
   SINGLE WORK CARD
   - 9:16 Video      -> Instagram Reels UI (.is-insta-reel)
   - 16:9 Video      -> YouTube Player UI (.is-yt-video)
   - 4:5 Post/Slides -> Instagram Feed Post UI (.is-insta-post)
   - Banners/Other   -> Standard Portfolio Card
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
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const isVideo = Boolean(item.video);
  const slides =
    Array.isArray(item.slides) && item.slides.length > 1 ? item.slides : null;
  const formatClass = getFormatClass(item);
  const hasMeta = Boolean(item.tag || item.title);
  const hasReach = Boolean(item.views || item.likes);

  const isInstaReel = formatClass === 'fmt-reel' && isVideo;
  const isYouTubeVideo = formatClass === 'fmt-video' && isVideo;
  const isInstaPost = formatClass === 'fmt-post' && !isVideo;
  const isStandardCard = !isInstaReel && !isYouTubeVideo && !isInstaPost;

  const handle = item.handle || '@clearbypolitical';

  useEffect(() => {
    mutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (videoRef.current?.error) setFailed(true);
  }, []);

  // Ensure only one video plays with audio at a time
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
    const pct = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    v.currentTime = pct * v.duration;
    setProgress(pct * 100);
  };

  const stepSlide = (e, dir) => {
    e.stopPropagation();
    if (!slides) return;
    setSlideIdx((prev) => (prev + dir + slides.length) % slides.length);
  };

  const modeClass = isInstaReel
    ? 'is-insta-reel'
    : isYouTubeVideo
      ? 'is-yt-video'
      : isInstaPost
        ? 'is-insta-post'
        : '';

  return (
    <article
      ref={cardRef}
      className={`ws-card ${formatClass} ${modeClass}`}
      onContextMenu={preventContext}
    >
      {/* INSTAGRAM FEED POST HEADER (4:5 Posts & Carousels) */}
      {isInstaPost && (
        <div className="igp-head">
          <div className="igp-author">
            <span className="igp-avatar" aria-hidden="true">CP</span>
            <div className="igp-author-text">
              <strong>{handle}</strong>
              {item.tag && <small>{item.tag}</small>}
            </div>
          </div>
          <button
            type="button"
            className="igp-more-btn"
            onClick={() => onOpen(slideIdx)}
            aria-label={`Open ${item.title || 'post'}`}
          >
            <MoreHorizontal size={18} />
          </button>
        </div>
      )}

      {/* MEDIA CONTAINER */}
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
            onTimeUpdate={isYouTubeVideo ? handleTimeUpdate : undefined}
            onError={() => setFailed(true)}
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
            {!isInstaPost && (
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
            )}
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

        {/* Top-Left Format / Reels / YouTube / Carousel Counter Badge */}
        {(!isInstaPost || slides) && (
          <span className="ws-badge">
            {isInstaReel ? (
              'Reels'
            ) : isYouTubeVideo ? (
              <>
                <YouTubeIcon />
                YouTube
              </>
            ) : slides ? (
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
        )}

        {/* Top-Right Mute / Expand */}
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
            <button
              type="button"
              className="ws-icon-btn"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(slideIdx);
              }}
              aria-label="Open fullscreen view"
            >
              <Maximize2 size={14} />
            </button>
          )}
        </div>

        {/* YouTube 16:9 Live Red Progress Bar */}
        {isYouTubeVideo && !failed && (
          <div
            className="yt-progress-track"
            onClick={handleSeek}
            role="slider"
            aria-label="Video progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            tabIndex={0}
          >
            <div className="yt-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        )}

        {/* Instagram Reels Overlay vs. Standard Reach Pill + Mobile Rail */}
        {isInstaReel ? (
          <>
            <div className="ig-gradient" aria-hidden="true" />

            <div className="ig-rail" onClick={(e) => e.stopPropagation()}>
              {item.likes && (
                <div className="ig-rail-item">
                  <Heart size={22} />
                  <span>{item.likes}</span>
                </div>
              )}
              {item.views && (
                <div className="ig-rail-item">
                  <Eye size={22} />
                  <span>{item.views}</span>
                </div>
              )}
              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ig-rail-btn"
                  aria-label="Open on Instagram"
                >
                  <Send size={20} />
                  <span>Open</span>
                </a>
              )}
              <button
                type="button"
                className="ig-rail-btn"
                onClick={() => onOpen(slideIdx)}
                aria-label="Watch fullscreen"
              >
                <Maximize2 size={19} />
                <span>Full</span>
              </button>
            </div>

            <div className="ig-caption">
              <div className="ig-user">
                <span className="ig-avatar">CP</span>
                <strong>{handle}</strong>
              </div>
              {item.title && <p className="ig-title">{item.title}</p>}
              <div className="ig-audio">
                <Music2 size={12} />
                <span>{item.audio || item.tag || 'Original Campaign Audio'}</span>
              </div>
            </div>
          </>
        ) : (
          <>
            {isStandardCard && hasReach && (
              <div className="ws-reach-pill" aria-label="Campaign reach">
                {item.views && (
                  <span>
                    <Eye size={13} /> {item.views}
                  </span>
                )}
                {item.likes && (
                  <span>
                    <Heart size={13} /> {item.likes}
                  </span>
                )}
              </div>
            )}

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
          </>
        )}
      </div>

      {/* YOUTUBE 16:9 CHANNEL FOOTER */}
      {isYouTubeVideo && (
        <div className="yt-footer">
          <div className="yt-channel">
            <span className="yt-avatar" aria-hidden="true">CP</span>
            <div className="yt-meta">
              <h4>{item.title || item.tag || `Campaign Film ${index + 1}`}</h4>
              <p>
                <span>{item.channel || 'Clearby Political'}</span>
                {item.views && <span> · {item.views} views</span>}
                {item.likes && <span> · {item.likes} likes</span>}
              </p>
            </div>
          </div>

          <div className="yt-actions">
            <button
              type="button"
              className="yt-watch-btn"
              onClick={() => onOpen(slideIdx)}
            >
              Watch Full
              <ArrowRight size={14} />
            </button>
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="yt-ext-btn"
                aria-label={`Open ${item.title || 'video'} on YouTube`}
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      )}

      {/* INSTAGRAM FEED POST FOOTER (4:5 Posts & Carousels) */}
      {isInstaPost && (
        <div className="igp-footer">
          <div className="igp-actions" onClick={(e) => e.stopPropagation()}>
            <div className="igp-actions-left">
              <button
                type="button"
                className={`igp-icon-btn ${liked ? 'is-liked' : ''}`}
                onClick={() => setLiked((prev) => !prev)}
                aria-pressed={liked}
                aria-label={liked ? 'Unlike post' : 'Like post'}
              >
                <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                className="igp-icon-btn"
                onClick={() => onOpen(slideIdx)}
                aria-label="Inspect post"
              >
                <MessageCircle size={20} />
              </button>
              {item.externalUrl ? (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="igp-icon-btn"
                  aria-label="Open original post"
                >
                  <Send size={19} />
                </a>
              ) : (
                <button
                  type="button"
                  className="igp-icon-btn"
                  onClick={() => onOpen(slideIdx)}
                  aria-label="Share or view fullscreen"
                >
                  <Send size={19} />
                </button>
              )}
            </div>

            {slides && (
              <div className="igp-dots">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`igp-dot ${i === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              className={`igp-icon-btn ${saved ? 'is-saved' : ''}`}
              onClick={() => setSaved((prev) => !prev)}
              aria-pressed={saved}
              aria-label={saved ? 'Unsave post' : 'Save post'}
            >
              <Bookmark size={20} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="igp-caption">
            {item.likes && <p className="igp-likes">{item.likes} likes</p>}
            {item.title && (
              <p className="igp-text">
                <strong>{handle}</strong> {item.title}
              </p>
            )}
            <button
              type="button"
              className="igp-view-btn"
              onClick={() => onOpen(slideIdx)}
            >
              {slides ? `View All ${slides.length} Slides` : 'View Design'}
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}

      {/* STANDARD FOOTER (Banners & Fallback Items) */}
      {isStandardCard && (
        <div className="ws-footer">
          {hasMeta && (
            <div className="ws-meta">
              {item.tag && <small>{item.tag}</small>}
              {item.title && <h3>{item.title}</h3>}
            </div>
          )}

          <div className="ws-footer-actions">
            <button
              type="button"
              className="ws-cta"
              onClick={() => onOpen(slideIdx)}
            >
              {isVideo ? 'Watch Full' : slides ? 'View Carousel' : 'View Design'}
              <ArrowRight size={15} />
            </button>

            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ws-ext-link"
                aria-label={`Open ${item.title || 'post'} on ${item.platform || 'social media'}`}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      )}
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