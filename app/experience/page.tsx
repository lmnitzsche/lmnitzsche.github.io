'use client';

import { useRef } from 'react';
import { portfolioData } from '@/lib/portfolio-data';

const MONTHS: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function parseMonthYear(value: string): Date | null {
  const [monthRaw, yearRaw] = value.trim().split(/\s+/);
  if (!monthRaw || !yearRaw) {
    return null;
  }

  const month = MONTHS[monthRaw.slice(0, 3).toLowerCase()];
  const year = Number(yearRaw);

  if (month === undefined || !Number.isInteger(year)) {
    return null;
  }

  return new Date(year, month, 1);
}

function pluralize(value: number, unit: 'year' | 'month') {
  return `${value} ${unit}${value === 1 ? '' : 's'}`;
}

type ExperienceRole = (typeof portfolioData.experience)[number]['roles'][number];
type ExperienceItem = (typeof portfolioData.experience)[number];

function formatRoleDuration(role: ExperienceRole, today: Date): string {
  if (!('startDate' in role) || !('endDate' in role) || !('duration' in role)) {
    return '';
  }

  if (!role.startDate || !role.endDate || !role.duration) {
    return role.duration;
  }

  const start = parseMonthYear(role.startDate);
  const end = role.endDate.toLowerCase() === 'present' ? today : parseMonthYear(role.endDate);

  if (!start || !end) {
    return role.duration;
  }

  const startIndex = start.getFullYear() * 12 + start.getMonth();
  const endIndex = end.getFullYear() * 12 + end.getMonth();
  const totalMonths = endIndex - startIndex + 1;

  if (totalMonths <= 0) {
    return role.duration;
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) {
    return pluralize(months, 'month');
  }

  if (months === 0) {
    return pluralize(years, 'year');
  }

  return `${pluralize(years, 'year')} ${pluralize(months, 'month')}`;
}

function getLogoFallback(company: string): string {
  const words = company
    .split(/[\s&-]+/)
    .filter(Boolean)
    .filter((word) => !['of', 'and', 'the'].includes(word.toLowerCase()));

  const initials = words.slice(0, 2).map((word) => word[0]?.toUpperCase() ?? '').join('');
  return initials || company.slice(0, 2).toUpperCase();
}

export default function ExperiencePage() {
  const { experience, recommendations } = portfolioData;
  const today = new Date();
  const recommendationsRef = useRef<HTMLDivElement>(null);
  const sections: Array<{
    key: 'professional' | 'independent';
    title: string;
    icon: string;
    order: string[];
  }> = [
    {
      key: 'professional',
      title: 'Professional Experience',
      icon: 'bi-briefcase',
      order: [
        'MetLife Investment Management',
        'News Corp',
        'BeReal',
        'Southern Illinois University Edwardsville',
      ],
    },
    {
      key: 'independent',
      title: 'Independent Ventures',
      icon: 'bi-lightbulb',
      order: [
        'University of Pennsylvania',
        'Southern Illinois University Edwardsville',
        'SIUE Machine Intelligence Community',
        'DorklyAI',
      ],
    },
  ];

  const getOrderedExperience = (section: (typeof sections)[number]): ExperienceItem[] => {
    return experience
      .filter((exp) => exp.category === section.key)
      .sort((a, b) => {
        const aIdx = section.order.indexOf(a.company);
        const bIdx = section.order.indexOf(b.company);
        const aOrder = aIdx === -1 ? Number.MAX_SAFE_INTEGER : aIdx;
        const bOrder = bIdx === -1 ? Number.MAX_SAFE_INTEGER : bIdx;
        return aOrder - bOrder;
      });
  };

  const scrollRecommendations = (direction: 'left' | 'right') => {
    if (!recommendationsRef.current) {
      return;
    }

    const track = recommendationsRef.current.firstElementChild as HTMLDivElement | null;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    const gap = track ? Number.parseFloat(getComputedStyle(track).gap || '0') : 0;
    const cardWidth = firstCard?.getBoundingClientRect().width ?? 320;
    const scrollAmount = cardWidth + gap;

    recommendationsRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: 'calc(var(--nav-height) + var(--space-3xl))',
        paddingBottom: 'var(--space-4xl)',
        background: 'var(--bg)'
      }}
    >
      <div className="container">
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {/* Page Header */}
          <div style={{ marginBottom: 'var(--space-lg)' }}>
            <h1
              style={{
                fontSize: '1.75rem',
                fontWeight: 600,
                color: 'var(--text)',
                marginBottom: 'var(--space-sm)',
                letterSpacing: '-0.02em',
                margin: 0
              }}
            >
              Experience
            </h1>
          </div>

          {/* Experience Items */}
          <section style={{ marginBottom: 'var(--space-3xl)' }}>
            {sections.map((section) => {
              const items = getOrderedExperience(section);
              return (
                <div
                  key={section.key}
                  style={{
                    marginBottom: section.key === 'professional' ? 'var(--space-3xl)' : 0,
                  }}
                >
                  <h2
                    id={section.key === 'professional' ? 'professional-experience' : 'independent-ventures'}
                    style={{
                      scrollMarginTop: 'calc(var(--nav-height) + var(--space-md))',
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      color: 'var(--text)',
                      margin: '0 0 var(--space-2xl) 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-md)',
                    }}
                  >
                    <i className={`bi ${section.icon}`} style={{ color: 'var(--accent)' }} aria-hidden="true"></i>
                    {section.title}
                  </h2>

                  {items.map((exp, companyIdx) => (
                    <div
                      key={`${section.key}-${exp.company}`}
                      style={{
                        display: 'flex',
                        gap: 'var(--space-lg)',
                        alignItems: 'flex-start',
                        paddingBottom: 'var(--space-2xl)',
                        marginBottom: companyIdx !== items.length - 1 ? 'var(--space-2xl)' : 0,
                        borderBottom: companyIdx !== items.length - 1 ? '1px solid var(--border)' : 'none',
                      }}
                    >
                      <div
                        style={{
                          flexShrink: 0,
                          width: '60px',
                          height: '60px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: 'var(--surface)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                          overflow: 'hidden',
                        }}
                      >
                        {exp.logo ? (
                          <img
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                        ) : (
                          <span
                            style={{
                              fontSize: '0.95rem',
                              fontWeight: 700,
                              color: 'var(--text-secondary)',
                              letterSpacing: '0.02em',
                            }}
                          >
                            {getLogoFallback(exp.company)}
                          </span>
                        )}
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ marginBottom: 'var(--space-lg)' }}>
                          <h3
                            style={{
                              fontSize: '1.2rem',
                              fontWeight: 600,
                              color: 'var(--text)',
                              margin: 0,
                            }}
                          >
                            {exp.company}
                          </h3>
                        </div>

                        <div>
                          {exp.roles.map((role, roleIdx) => {
                            const roleDuration = formatRoleDuration(role, today);
                            const hasDateRange =
                              'startDate' in role &&
                              'endDate' in role &&
                              Boolean(role.startDate && role.endDate);

                            return (
                              <div
                                key={`${exp.company}-${role.position}`}
                                style={{
                                  marginBottom: roleIdx !== exp.roles.length - 1 ? 'var(--space-xl)' : 0,
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    gap: 'var(--space-md)',
                                    flexWrap: 'wrap',
                                    marginBottom: 'var(--space-sm)',
                                  }}
                                >
                                  <div>
                                    <p
                                      style={{
                                        fontSize: '1.025rem',
                                        color: 'var(--text)',
                                        margin: 0,
                                        fontWeight: 500,
                                      }}
                                    >
                                      {role.position}
                                    </p>
                                    {roleDuration && (
                                      <p
                                        style={{
                                          fontSize: '0.9rem',
                                          color: 'var(--text-secondary)',
                                          margin: '4px 0 0 0',
                                        }}
                                      >
                                        {roleDuration}
                                      </p>
                                    )}
                                  </div>
                                  {hasDateRange && (
                                    <span
                                      style={{
                                        fontSize: '0.95rem',
                                        color: 'var(--text-secondary)',
                                        whiteSpace: 'nowrap',
                                        fontWeight: 500,
                                      }}
                                    >
                                      {'startDate' in role && 'endDate' in role
                                        ? `${role.startDate} – ${role.endDate}`
                                        : ''}
                                    </span>
                                  )}
                                </div>

                                {role.tagline && (
                                  <p
                                    style={{
                                      fontSize: '0.95rem',
                                      color: 'var(--accent)',
                                      fontStyle: 'italic',
                                      margin: '6px 0 var(--space-md) 0',
                                    }}
                                  >
                                    {role.tagline}
                                  </p>
                                )}

                                {role.bullets.length > 0 && (
                                  <ul
                                    style={{
                                      listStyle: 'none',
                                      padding: 0,
                                      margin: 0,
                                    }}
                                  >
                                    {role.bullets.map((bullet, bulletIdx) => (
                                      <li
                                        key={`${role.position}-${bulletIdx}`}
                                        style={{
                                          fontSize: '0.95rem',
                                          color: 'var(--text)',
                                          lineHeight: 1.6,
                                          marginBottom: 'var(--space-sm)',
                                          paddingLeft: 'var(--space-md)',
                                          position: 'relative',
                                        }}
                                      >
                                        <span
                                          style={{
                                            position: 'absolute',
                                            left: 0,
                                            color: 'var(--accent)',
                                          }}
                                        >
                                          •
                                        </span>
                                        {bullet}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </section>

          <section>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 'var(--space-md)',
                marginBottom: 'var(--space-sm)',
                flexWrap: 'wrap',
              }}
            >
              <h2
                id="recommendations"
                style={{
                  scrollMarginTop: 'calc(var(--nav-height) + var(--space-md))',
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: 'var(--text)',
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-md)',
                }}
              >
                <i className="bi bi-chat-quote" style={{ color: 'var(--accent)' }} aria-hidden="true"></i>
                Recommendations
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
                <a
                  href="https://www.linkedin.com/in/logan-nitzsche/details/recommendations/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--space-sm)',
                    padding: 'var(--space-sm) var(--space-md)',
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text)',
                    textDecoration: 'none',
                    fontSize: '0.9375rem',
                    fontWeight: 500,
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.color = 'var(--accent)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.color = 'var(--text)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <i className="bi bi-linkedin" aria-hidden="true"></i>
                  View on LinkedIn
                </a>
                <button
                  type="button"
                  aria-label="Scroll recommendations left"
                  onClick={() => scrollRecommendations('left')}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    color: 'var(--text)',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    lineHeight: 1,
                    transition: 'border-color 0.2s ease, transform 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Scroll recommendations right"
                  onClick={() => scrollRecommendations('right')}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    color: 'var(--text)',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    lineHeight: 1,
                    transition: 'border-color 0.2s ease, transform 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  →
                </button>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '32px',
                  background: 'linear-gradient(to right, var(--bg), transparent)',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: '32px',
                  background: 'linear-gradient(to left, var(--bg), transparent)',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              />
              <div
                ref={recommendationsRef}
                style={{
                  overflowX: 'auto',
                  overflowY: 'hidden',
                  padding: '4px 2px var(--space-sm) 2px',
                  scrollSnapType: 'x mandatory',
                  scrollBehavior: 'smooth',
                  cursor: 'grab',
                  scrollbarWidth: 'thin',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    gap: 'var(--space-lg)',
                    width: 'max-content',
                    paddingRight: 'var(--space-xs)',
                  }}
                >
                  {recommendations.map((recommendation) => (
                    <a
                      key={recommendation.name}
                      href={recommendation.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: 'min(420px, 85vw)',
                        minWidth: 'min(320px, 85vw)',
                        textDecoration: 'none',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        padding: 'var(--space-lg)',
                        color: 'inherit',
                        scrollSnapAlign: 'start',
                        transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
                        boxShadow: '0 2px 14px rgba(0, 0, 0, 0.06)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--space-md)',
                          marginBottom: 'var(--space-md)',
                        }}
                      >
                        <img
                          src={recommendation.imageUrl}
                          alt={recommendation.name}
                          loading="lazy"
                          style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '1px solid var(--border)',
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <p
                            style={{
                              margin: 0,
                              color: 'var(--text)',
                              fontSize: '1rem',
                              fontWeight: 600,
                            }}
                          >
                            {recommendation.name}
                          </p>
                          <p
                            style={{
                              margin: '2px 0 0 0',
                              color: 'var(--text-secondary)',
                              fontSize: '0.875rem',
                              lineHeight: 1.4,
                            }}
                          >
                            {recommendation.title}
                          </p>
                        </div>
                      </div>

                      <p
                        style={{
                          margin: 0,
                          color: 'var(--text)',
                          fontSize: '0.95rem',
                          lineHeight: 1.7,
                          maxHeight: '220px',
                          overflowY: 'auto',
                          paddingRight: 'var(--space-xs)',
                        }}
                      >
                        "{recommendation.quote}"
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
