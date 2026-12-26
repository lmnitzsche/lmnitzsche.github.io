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

function formatRoleDuration(role: ExperienceRole, today: Date): string {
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

export default function ExperiencePage() {
  const { experience, recommendations } = portfolioData;
  const today = new Date();
  const recommendationsRef = useRef<HTMLDivElement>(null);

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
            {experience.map((exp, companyIdx) => (
              <div
                key={companyIdx}
                style={{
                  paddingBottom: 'var(--space-2xl)',
                  marginBottom: companyIdx !== experience.length - 1 ? 'var(--space-2xl)' : 0,
                  borderBottom: companyIdx !== experience.length - 1 ? '1px solid var(--border)' : 'none'
                }}
              >
                {/* Company Name */}
                <div style={{ marginBottom: 'var(--space-lg)' }}>
                  <h2 style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: 'var(--text)',
                    margin: 0
                  }}>
                    {exp.company}
                  </h2>
                </div>

                {/* Roles */}
                <div>
                  {exp.roles.map((role, roleIdx) => (
                    <div
                      key={roleIdx}
                      style={{
                        marginBottom: roleIdx !== exp.roles.length - 1 ? 'var(--space-xl)' : 0
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 'var(--space-md)',
                        flexWrap: 'wrap',
                        marginBottom: 'var(--space-sm)'
                      }}>
                        <div>
                          <p style={{
                            fontSize: '1.025rem',
                            color: 'var(--text)',
                            margin: 0,
                            fontWeight: 500
                          }}>
                            {role.position}
                          </p>
                          <p style={{
                            fontSize: '0.9rem',
                            color: 'var(--text-secondary)',
                            margin: '4px 0 0 0'
                          }}>
                            {formatRoleDuration(role, today)}
                          </p>
                        </div>
                        <span style={{
                          fontSize: '0.95rem',
                          color: 'var(--text-secondary)',
                          whiteSpace: 'nowrap',
                          fontWeight: 500
                        }}>
                          {role.startDate} – {role.endDate}
                        </span>
                      </div>

                      {/* Tagline */}
                      {role.tagline && (
                        <p style={{
                          fontSize: '0.95rem',
                          color: 'var(--accent)',
                          fontStyle: 'italic',
                          margin: '6px 0 var(--space-md) 0'
                        }}>
                          {role.tagline}
                        </p>
                      )}

                      {/* Bullets */}
                      <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0
                      }}>
                        {role.bullets.map((bullet, bulletIdx) => (
                          <li
                            key={bulletIdx}
                            style={{
                              fontSize: '0.95rem',
                              color: 'var(--text)',
                              lineHeight: 1.6,
                              marginBottom: 'var(--space-sm)',
                              paddingLeft: 'var(--space-md)',
                              position: 'relative'
                            }}
                          >
                            <span style={{
                              position: 'absolute',
                              left: 0,
                              color: 'var(--accent)'
                            }}>•</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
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
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 600,
                  color: 'var(--text)',
                  margin: 0,
                }}
              >
                Recommendations received
              </h2>
              <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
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
