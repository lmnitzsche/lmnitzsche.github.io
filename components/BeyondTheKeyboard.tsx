'use client';

import { useId, useRef, useState } from 'react';
import { portfolioData } from '@/lib/portfolio-data';
import styles from './BeyondTheKeyboard.module.css';

export default function BeyondTheKeyboard() {
  const [isExpanded, setIsExpanded] = useState(false);
  const regionId = useId();
  const carouselRef = useRef<HTMLDivElement>(null);
  const { entries } = portfolioData.beyondTheKeyboard;

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) {
      return;
    }

    const firstTile = carouselRef.current.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(carouselRef.current).gap || '0');
    const tileWidth = firstTile?.getBoundingClientRect().width ?? 232;
    const offset = tileWidth + gap;

    carouselRef.current.scrollBy({
      left: direction === 'left' ? -offset : offset,
      behavior: 'smooth',
    });
  };

  return (
    <section className={styles.section}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={isExpanded}
        aria-controls={regionId}
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        <span className={styles.toggleMain}>
          <span className={styles.gamepad} aria-hidden="true">
            <i className="bi bi-controller" />
          </span>
          <span>
            <h2 className={styles.title}>Beyond the Keyboard</h2>
            <p className={styles.subtitle}>What I&apos;m into when I&apos;m not building things.</p>
          </span>
        </span>
        <span
          className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ''}`}
          aria-hidden="true"
        >
          <i className="bi bi-chevron-down" />
        </span>
      </button>

      <div
        id={regionId}
        role="region"
        aria-label="Beyond the Keyboard details"
        className={`${styles.panel} ${isExpanded ? styles.panelOpen : ''}`}
      >
        <div className={styles.panelInner}>
          <div className={styles.panelContent}>
            <div className={styles.controls}>
              <button
                type="button"
                aria-label="Scroll Beyond the Keyboard left"
                onClick={() => scrollCarousel('left')}
                className={styles.arrowButton}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Scroll Beyond the Keyboard right"
                onClick={() => scrollCarousel('right')}
                className={styles.arrowButton}
              >
                →
              </button>
            </div>
            <div className={styles.carousel} aria-label="Interests carousel" role="list" ref={carouselRef}>
              {entries.map((entry) => (
                <article key={entry.title} className={styles.tile} role="listitem">
                  <div className={styles.visual} aria-hidden="true">
                    <img src={entry.imageUrl} alt="" loading="lazy" />
                  </div>
                  <p className={styles.interestName}>{entry.title}</p>
                  <p className={styles.caption}>{entry.caption}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
