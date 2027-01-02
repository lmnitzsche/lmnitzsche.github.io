'use client';

import { portfolioData } from '@/lib/portfolio-data';

export default function EducationPage() {
  const { education, certifications } = portfolioData;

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
              Education
            </h1>
          </div>

          {/* Education Section */}
          <section style={{
            marginBottom: 'var(--space-4xl)',
            paddingBottom: 'var(--space-3xl)',
            borderBottom: '1px solid var(--border)'
          }}>
            <h2
              id="degrees"
              style={{
                scrollMarginTop: 'calc(var(--nav-height) + var(--space-md))',
                fontSize: '1.5rem',
                fontWeight: 600,
                color: 'var(--text)',
                marginBottom: 'var(--space-2xl)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)'
              }}
            >
              <i className="bi bi-mortarboard" style={{ color: 'var(--accent)' }}></i>
              Degrees
            </h2>

            <div>
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: 'var(--space-lg)',
                    paddingBottom: 'var(--space-2xl)',
                    marginBottom: idx !== education.length - 1 ? 'var(--space-2xl)' : 0,
                    borderBottom: idx !== education.length - 1 ? '1px solid var(--border)' : 'none',
                    alignItems: 'flex-start'
                  }}
                >
                  {/* Logo */}
                  {edu.logo && (
                    <div style={{
                      flexShrink: 0,
                      width: '60px',
                      height: '60px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'var(--surface)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border)',
                      overflow: 'hidden'
                    }}>
                      <img
                        src={edu.logo}
                        alt={edu.school}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      color: 'var(--text)',
                      margin: 0,
                      marginBottom: 'var(--space-xs)'
                    }}>
                      {edu.degree}
                    </h3>
                    {edu.minor && (
                      <p style={{
                        fontSize: '0.95rem',
                        color: 'var(--text-secondary)',
                        margin: '4px 0 var(--space-sm) 0',
                        fontWeight: 400
                      }}>
                        {edu.minor}
                      </p>
                    )}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 'var(--space-md)',
                      flexWrap: 'wrap'
                    }}>
                      <p style={{
                        fontSize: '0.95rem',
                        color: 'var(--text-secondary)',
                        margin: 0,
                        fontWeight: 500
                      }}>
                        {edu.school}
                      </p>
                      <span style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)',
                        whiteSpace: 'nowrap'
                      }}>
                        {edu.startDate} – {edu.endDate}{edu.expected && ' (Expected)'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications Section */}
          <section>
            <h2
              id="certifications"
              style={{
                scrollMarginTop: 'calc(var(--nav-height) + var(--space-md))',
                fontSize: '1.5rem',
                fontWeight: 600,
                color: 'var(--text)',
                marginBottom: 'var(--space-2xl)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)'
              }}
            >
              <i className="bi bi-award" style={{ color: 'var(--accent)' }}></i>
              Certifications
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 'var(--space-lg)'
              }}
            >
              {certifications.map((cert, idx) => (
                <a
                  key={idx}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-lg)',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    display: 'block'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-sm)',
                      marginBottom: 'var(--space-md)'
                    }}
                  >
                    <i
                      className="bi bi-award-fill"
                      style={{ color: 'var(--accent)', fontSize: '1.25rem' }}
                    ></i>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      {cert.issuer}
                    </span>
                  </div>
                  <h4
                    style={{
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: 'var(--text)',
                      marginBottom: 'var(--space-xs)',
                      lineHeight: 1.4,
                      margin: 0
                    }}
                  >
                    {cert.name}
                  </h4>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--accent)',
                      fontWeight: 500,
                      margin: 0,
                      marginTop: 'var(--space-sm)'
                    }}
                  >
                    View Certificate →
                  </p>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

