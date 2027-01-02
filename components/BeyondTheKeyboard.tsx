'use client';

import { useId, useRef, useState } from 'react';
import { portfolioData } from '@/lib/portfolio-data';
import styles from './BeyondTheKeyboard.module.css';

type InterestEntry = (typeof portfolioData.beyondTheKeyboard.entries)[number];

function InterestTile({ entry }: { entry: InterestEntry }) {
  return (
    <article className={styles.tile} role="listitem">
      <div className={styles.visual} aria-hidden="true">
        <img src={entry.imageUrl} alt="" loading="lazy" />
      </div>
      <p className={styles.interestName}>{entry.title}</p>
      <p className={styles.caption}>{entry.caption}</p>
    </article>
  );
}

export default function BeyondTheKeyboard() {
  const [isRecommendationsExpanded, setIsRecommendationsExpanded] = useState(false);
  const fandomCarouselId = useId();
  const carouselRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { entries } = portfolioData.beyondTheKeyboard;
  const sections = [
    {
      key: 'how-i-spend-my-time',
      title: 'How I Spend My Time',
      description: "What I'm into when I'm not building things.",
    },
    {
      key: 'what-i-geek-out-about',
      title: 'What I Geek Out About',
      description: "Fandoms I'm unapologetically nerdy about.",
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
      <h2 id="beyond-the-keyboard" className={styles.title}>
        <i className="bi bi-controller" aria-hidden="true" />
        Beyond the Keyboard
      </h2>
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
                  id={section.key === 'what-i-geek-out-about' ? fandomCarouselId : undefined}
                  className={styles.carousel}
                  aria-label={`${section.title} carousel`}
                  role="list"
                  ref={(el) => {
                    carouselRefs.current[section.key] = el;
                  }}
                >
                  {entries
                    .filter((entry) => entry.section === section.key)
                    .map((entry) => <InterestTile key={entry.title} entry={entry} />)}
                  {section.key === 'what-i-geek-out-about' && (
                    <>
                      <div className={`${styles.tile} ${styles.recommendationTile}`} role="listitem">
                        <button
                          type="button"
                          className={styles.recommendationToggle}
                          aria-expanded={isRecommendationsExpanded}
                          aria-controls={fandomCarouselId}
                          onClick={() => setIsRecommendationsExpanded((prev) => !prev)}
                        >
                          <span className={styles.recommendationIcon} aria-hidden="true">
                            <i className="bi bi-collection-play" />
                          </span>
                          <span className={styles.recommendationTitle}>Putting You On</span>
                          <span className={styles.recommendationAction}>
                            {isRecommendationsExpanded ? 'Hide recommendations' : 'Show recommendations'}
                            <span aria-hidden="true">{isRecommendationsExpanded ? '−' : '+'}</span>
                          </span>
                        </button>
                      </div>
                      {isRecommendationsExpanded && entries
                        .filter((entry) => entry.section === 'putting-you-on')
                        .map((entry) => <InterestTile key={entry.title} entry={entry} />)}
                    </>
                  )}
                </div>
              </div>
            ))}

      </div>
    </section>
  );
}
