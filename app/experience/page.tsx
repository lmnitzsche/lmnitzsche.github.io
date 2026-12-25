'use client';

import { portfolioData } from '@/lib/portfolio-data';

export default function ExperiencePage() {
  const { experience } = portfolioData;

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
                            {role.duration}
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
        </div>
      </div>
    </main>
  );
}
