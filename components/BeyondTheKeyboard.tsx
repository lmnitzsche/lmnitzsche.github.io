'use client';

import { useId, useRef, useState } from 'react';
import { portfolioData } from '@/lib/portfolio-data';
import styles from './BeyondTheKeyboard.module.css';

export default function BeyondTheKeyboard() {
  const [isExpanded, setIsExpanded] = useState(false);
  const regionId = useId();
  const carouselRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { entries } = portfolioData.beyondTheKeyboard;
  const sections = [
    {
      key: 'how-i-spend-my-time',
      title: 'How I Spend My Time',
      description: 'The many ways I entertain myself.',
    },
    {
      key: 'what-i-geek-out-about',
      title: 'What I Geek Out About',
      description: "Fandoms I'm unapologetically nerdy about.",
    },
    {
      key: 'putting-you-on',
      title: 'Putting You On',
      description: "Things I've discovered that I think are worth sharing.",
    },
  ] as const;

  const scrollCarousel = (sectionKey: string, direction: 'left' | 'right') => {
    const carousel = carouselRefs.current[sectionKey];
    if (!carousel) {
      return;
    }

    const firstTile = carousel.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(carousel).gap || '0');
    const tileWidth = firstTile?.getBoundingClientRect().width ?? 232;
    const offset = tileWidth + gap;

    carousel.scrollBy({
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
            {sections.map((section) => (
              <div key={section.key} className={styles.groupBlock}>
                <h3 className={styles.groupTitle}>{section.title}</h3>
                <p className={styles.groupDescription}>{section.description}</p>
                <div className={styles.controls}>
                  <button
                    type="button"
                    aria-label={`Scroll ${section.title} left`}
                    onClick={() => scrollCarousel(section.key, 'left')}
                    className={styles.arrowButton}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label={`Scroll ${section.title} right`}
                    onClick={() => scrollCarousel(section.key, 'right')}
                    className={styles.arrowButton}
                  >
                    →
                  </button>
                </div>
                <div
                  className={styles.carousel}
                  aria-label={`${section.title} carousel`}
                  role="list"
                  ref={(el) => {
                    carouselRefs.current[section.key] = el;
                  }}
                >
                  {entries
                    .filter((entry) => entry.section === section.key)
                    .map((entry) => (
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
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
