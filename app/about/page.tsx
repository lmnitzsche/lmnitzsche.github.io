'use client';

import GitHubContributions from '@/components/GitHubContributions';
import BeyondTheKeyboard from '@/components/BeyondTheKeyboard';
import { portfolioData } from '@/lib/portfolio-data';

export default function ContactPage() {
  const { skills } = portfolioData;
  const skillCategoryLabels: Record<string, string> = {
    ml: 'Machine Learning',
    cloud: 'Cloud & DevOps',
  };

  return (
    <main style={{
      minHeight: '100vh',
      paddingTop: 'calc(var(--nav-height) + var(--space-3xl))',
      paddingBottom: 'var(--space-4xl)'
    }}>
      <div className="container">
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 'var(--space-lg)',
            marginBottom: 'var(--space-lg)'
          }}>
            <h1 style={{
              fontSize: '1.75rem',
              fontWeight: 600,
              color: 'var(--text)',
              letterSpacing: '-0.02em',
              margin: 0
            }}>
              About
            </h1>
            
            <div style={{
              display: 'flex',
              gap: 'var(--space-md)',
              flexWrap: 'wrap'
            }}>
              <a
                href="https://www.linkedin.com/in/logan-nitzsche/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-sm)',
                  padding: 'var(--space-md) var(--space-lg)',
                  background: 'transparent',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.color = 'var(--accent)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <i className="bi bi-linkedin"></i>
                Connect on LinkedIn
              </a>
              
              <a
                href="mailto:logannitzsche8@gmail.com"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-sm)',
                  padding: 'var(--space-md) var(--space-lg)',
                  background: 'var(--accent)',
                  border: '1px solid var(--accent)',
                  borderRadius: 'var(--radius-md)',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <i className="bi bi-envelope"></i>
                Email me
              </a>
            </div>
          </div>

          {/* About Section */}
          <section style={{
            marginBottom: 'var(--space-2xl)',
            paddingBottom: 'var(--space-3xl)',
            borderBottom: '1px solid var(--border)'
          }}>
            <h2 id="introduction" style={{
              scrollMarginTop: 'calc(var(--nav-height) + var(--space-md))',
              fontSize: '1.75rem',
              fontWeight: 700,
              color: 'var(--text)',
              marginBottom: 'var(--space-2xl)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-md)'
            }}>
              <i className="bi bi-person" style={{ color: 'var(--accent)' }} aria-hidden="true"></i>
              Introduction
            </h2>
            <div style={{
              lineHeight: 1.8,
              color: 'var(--text)',
              fontSize: '1rem'
            }}>
              <p style={{ marginBottom: 'var(--space-md)' }}>
                I'm a software engineer and lifelong learner with a passion for turning useful knowledge into something epic.
              </p>
              <p style={{ marginBottom: 'var(--space-md)' }}>
                I currently work at MetLife Investment Management and study data science at the University of Pennsylvania, having previously earned my bachelor's and master's degrees in computer science.
              </p>
              <p>
                My entrepreneurial and creative interests have led me to build businesses, grow online communities, produce music, and develop investment strategies. I value creative and financial independence and the freedom they provide to live life on my own terms.
              </p>
            </div>
          </section>

          {/* Skills Section */}
          <section style={{
            marginBottom: 'var(--space-4xl)',
            paddingBottom: 'var(--space-3xl)',
            borderBottom: '1px solid var(--border)'
          }}>
            <h2
              id="technical-skills"
              style={{
                scrollMarginTop: 'calc(var(--nav-height) + var(--space-md))',
                fontSize: '1.75rem',
                fontWeight: 700,
                color: 'var(--text)',
                marginBottom: 'var(--space-2xl)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)'
              }}
            >
              <i className="bi bi-gear" style={{ color: 'var(--accent)' }}></i>
              Technical Skills
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'var(--space-2xl)'
              }}
            >
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h3
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--accent)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: 'var(--space-md)'
                    }}
                  >
                    {skillCategoryLabels[category] ?? category.replace(/_/g, ' ')}
                  </h3>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 'var(--space-sm)'
                    }}
                  >
                    {(items as string[]).map((skill, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '6px 14px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.9rem',
                          color: 'var(--text)',
                          fontWeight: 500
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <BeyondTheKeyboard />

          {/* GitHub Stats */}
          <div style={{
            marginTop: 'var(--space-3xl)',
            paddingTop: 'var(--space-2xl)'
          }}>
            <GitHubContributions username="lmnitzsche" />
          </div>
        </div>
      </div>
    </main>
  );
}

