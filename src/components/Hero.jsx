import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';
import { storeConfig } from '../data/storeConfig';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function Hero() {
  const { heroVideo } = mediaConfig;
  const slides = heroVideo.fallbackSlides;
  const videoRef = useRef(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReduced(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    return undefined;
  }, []);

  const shouldRenderVideo =
    heroVideo.enabled && !videoFailed && !autoplayBlocked && !prefersReduced;

  // Attempt silent autoplay when video is mounted; fall back cleanly to poster if blocked
  useEffect(() => {
    if (!shouldRenderVideo || !videoRef.current) return;
    const el = videoRef.current;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setAutoplayBlocked(true);
      });
    }
  }, [shouldRenderVideo]);

  // Silent automatic crossfade reel when video asset is not yet supplied and motion is allowed
  useEffect(() => {
    if (heroVideo.enabled || prefersReduced) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [heroVideo.enabled, prefersReduced, slides.length]);

  const showStaticPosterOnly =
    prefersReduced || (heroVideo.enabled && (videoFailed || autoplayBlocked));

  return (
    <section
      id="top"
      className="relative w-full min-h-[88svh] lg:min-h-[82vh] lg:aspect-[16/9] lg:max-h-[920px] flex items-end lg:items-center overflow-hidden bg-forest-950 pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Background Cinematic Video / Poster / Silent Crossfade (Zero Controls or Arrows) */}
      <div className="pointer-events-none absolute inset-0 bg-forest-950 select-none">
        {showStaticPosterOnly ? (
          <img
            src={heroVideo.poster}
            alt="Abundant spread of authentic Telugu homemade snacks, sweets, Andhra pickles, and podis on brass platters"
            className="h-full w-full object-cover object-center"
          />
        ) : shouldRenderVideo ? (
          <>
            <img
              src={heroVideo.poster}
              alt="Abundant spread of authentic Telugu homemade snacks, sweets, Andhra pickles, and podis on brass platters"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                videoReady ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              controls={false}
              disablePictureInPicture
              controlsList="nodownload noplaybackrate nofullscreen"
              preload="metadata"
              poster={heroVideo.poster}
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              aria-hidden="true"
              className={`hero-bg-video h-full w-full object-cover object-center transition-opacity duration-1000 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {heroVideo.webmSrc && <source src={heroVideo.webmSrc} type="video/webm" />}
              <source src={heroVideo.mp4Src} type="video/mp4" />
            </video>
          </>
        ) : (
          <div className="absolute inset-0">
            {slides.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1500ms] ease-in-out ${
                    isActive ? 'opacity-100 animate-ken-burns' : 'opacity-0 scale-100'
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Forest-green cinematic scrim for crisp text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/70 to-forest-950/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-forest-950/55"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Brand Identity & Primary Calls to Action */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            className="hero-enter inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/75 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-gold-200 mb-6"
            style={{ animationDelay: '60ms' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            <span>{storeConfig.brandName}</span>
          </div>

          <h1
            className="hero-enter font-serif text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.06] tracking-tight text-cream-50"
            style={{ animationDelay: '160ms' }}
          >
            Traditional Taste.
            <span className="block italic text-gold-300 font-medium mt-1">
              Homemade Happiness.
            </span>
          </h1>

          <p
            className="hero-enter mt-5 font-serif text-xl sm:text-2xl text-cream-100/95 tracking-wide"
            style={{ animationDelay: '280ms' }}
          >
            Authentic Telugu Homemade Foods
          </p>

          <p
            className="hero-enter mt-3 text-sm sm:text-base leading-relaxed text-cream-200/85 max-w-xl"
            style={{ animationDelay: '360ms' }}
          >
            Traditional chekkalu, murukulu, Andhra pickles, nostalgic sweets, and roasted podis —
            prepared in small batches for households in Hyderabad with personal WhatsApp ordering.
          </p>

          {/* Primary Actions */}
          <div
            className="hero-enter mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
            style={{ animationDelay: '460ms' }}
          >
            <a
              href="#catalogue"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold-400 px-6 sm:px-7 py-3.5 text-sm font-semibold text-forest-950 shadow-elevated transition-all duration-300 hover:bg-gold-300 hover:-translate-y-0.5"
            >
              <span>Explore Our Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage('general'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream-200/40 bg-forest-900/65 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-cream-50 transition-all duration-300 hover:border-gold-300 hover:bg-forest-800/85 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Grounded Service Highlights */}
          <div
            className="hero-enter mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gold-400/20 pt-6 max-w-xl"
            style={{ animationDelay: '580ms' }}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-300 font-semibold">
                Small-Batch Craft
              </p>
              <p className="mt-1 text-xs text-cream-200/80 leading-relaxed">
                Familiar Andhra &amp; Telangana home recipes
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-300 font-semibold flex items-center gap-1">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Hyderabad First
              </p>
              <p className="mt-1 text-xs text-cream-200/80 leading-relaxed">
                Expanding carefully across India soon
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-300 font-semibold">
                Direct WhatsApp
              </p>
              <p className="mt-1 text-xs text-cream-200/80 leading-relaxed">
                Confirm pricing &amp; availability personally
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Ambient Scroll Cue */}
      <a
        href="#featured"
        aria-label="Scroll to featured products"
        className="hidden md:flex absolute bottom-7 right-8 z-10 flex-col items-center gap-2 text-cream-200/75 hover:text-gold-300 transition-colors"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Explore</span>
        <span className="h-9 w-px bg-gradient-to-b from-gold-300 to-transparent" />
      </a>
    </section>
  );
}
