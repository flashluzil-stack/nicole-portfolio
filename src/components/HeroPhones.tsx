import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { MediaImage, Product } from '../content/types';
import { useI18n } from '../i18n';
import { Img } from './Img';

const INTERVAL = 3200;

/** One phone whose screen crossfades through several real app screens. */
function Phone({ product, screens, index, label, className }: { product: Product; screens: MediaImage[]; index: number; label: string; className: string }) {
  return (
    <div className={`hero-phones__item ${className}`}>
      <figure className="device" style={{ ['--device-accent' as string]: product.accent }}>
        <div className="device__frame">
          <div className="device__screen hero-phones__screen">
            {screens.map((s, i) => (
              <div key={s.src} className={`hero-phones__slide${i === index % screens.length ? ' is-active' : ''}`} aria-hidden={i !== index % screens.length}>
                <Img image={s} sizes="(min-width: 900px) 240px, 40vw" priority={i === 0} />
              </div>
            ))}
          </div>
          <span className="device__notch" aria-hidden />
        </div>
      </figure>
      <span className="hero-phones__label">{label}</span>
    </div>
  );
}

/**
 * Home hero: Flash Luz client and business apps. The screens change on their
 * own, and the phones follow the pointer and the scroll a little. All motion
 * stops when the visitor prefers reduced motion.
 */
export function HeroPhones({ product, client, business }: { product: Product; client: MediaImage[]; business: MediaImage[] }) {
  const { t } = useI18n();
  const ref = useRef<HTMLAnchorElement>(null);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), INTERVAL);
    return () => window.clearInterval(id);
  }, [reduced]);

  // Pointer tilt and scroll drift, written to CSS variables.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let frame = 0;
    const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(3));
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        set('--px', (e.clientX - r.left) / r.width - 0.5);
        set('--py', (e.clientY - r.top) / r.height - 0.5);
      });
    };
    const onLeave = () => {
      set('--px', 0);
      set('--py', 0);
    };
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      set('--sy', Math.max(-1, Math.min(1, r.top / window.innerHeight)));
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return (
    <Link ref={ref} to="/technology#flash-luz" className="home-hero__products" aria-label={t.home.heroVisualLabel}>
      <div className="hero-phones">
        <Phone product={product} screens={business} index={index} label={t.home.heroBusiness} className="hero-phones__item--back" />
        <Phone product={product} screens={client} index={index} label={t.home.heroClient} className="hero-phones__item--front" />
      </div>
      <span className="hero-phones__badge">
        {product.logo && <Img image={product.logo} sizes="28px" className="hero-phones__logo" />}
        <span lang="en">{product.name}</span>
        <span className="hero-phones__live">
          <span className="status__dot" aria-hidden /> {t.home.heroLive}
        </span>
      </span>
    </Link>
  );
}
