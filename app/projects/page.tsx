'use client';

import { useState, useEffect } from 'react';
import { portfolioData } from '@/lib/portfolio-data';

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  language: string;
  topics: string[];
  fork: boolean;
}

function getPriorityTopics(topics: string[]): string[] {
  const priorityTopics = ['nextjs', 'next', 'nodejs', 'node', 'react', 'postgresql', 'postegresql', 'postgres', 'typescript', 'javascript', 'python'];
  const sortedTopics = [...topics].sort((a, b) => {
    const aPriority = priorityTopics.indexOf(a.toLowerCase());
    const bPriority = priorityTopics.indexOf(b.toLowerCase());
    if (aPriority !== -1 && bPriority !== -1) return aPriority - bPriority;
    if (aPriority !== -1) return -1;
    if (bPriority !== -1) return 1;
    return 0;
  });
  return sortedTopics.slice(0, 3);
}

export default function ProjectsPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const reposRes = await fetch('https://api.github.com/users/lmnitzsche/repos?sort=updated&per_page=100');
        const reposData = await reposRes.json();
        
        const filtered = reposData
          .filter((repo: GitHubRepo) => !repo.fork)
          .sort((a: GitHubRepo, b: GitHubRepo) => b.stargazers_count - a.stargazers_count);
        
        setRepos(filtered);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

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
          maxWidth: '1200px',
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
              Projects
            </h1>
            <p
              style={{
                fontSize: '1.025rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginTop: 'var(--space-sm)'
              }}
            >
              A collection of my recent projects and open-source contributions
            </p>
          </div>

          {/* Projects Grid */}
          <section>
            {loading ? (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '400px',
                color: 'var(--text-secondary)'
              }}>
                Loading projects...
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                  gap: 'var(--space-lg)'
                }}
              >
                {repos.map(repo => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-lg)',
                      padding: 'var(--space-lg)',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%'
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
                    {/* Header with name and stars */}
                    <div style={{ marginBottom: 'var(--space-md)' }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 'var(--space-md)',
                        marginBottom: 'var(--space-sm)'
                      }}>
                        <h3
                          style={{
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            color: 'var(--text)',
                            margin: 0,
                            wordBreak: 'break-word'
                          }}
                        >
                          {repo.name}
                        </h3>
                        {repo.stargazers_count > 0 && (
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-xs)',
                            whiteSpace: 'nowrap',
                            padding: '4px 8px',
                            background: 'var(--accent)10',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.85rem'
                          }}>
                            <i className="bi bi-star-fill" style={{ color: 'var(--accent)' }}></i>
                            <span style={{ color: 'var(--accent)', fontWeight: 500 }}>
                              {repo.stargazers_count}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    {repo.description && (
                      <p
                        style={{
                          fontSize: '0.9rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.5,
                          marginBottom: 'var(--space-md)',
                          flex: 1
                        }}
                      >
                        {repo.description}
                      </p>
                    )}

                    {/* Footer with language and topics */}
                    <div style={{
                      marginTop: 'auto',
                      paddingTop: 'var(--space-md)',
                      borderTop: '1px solid var(--border)'
                    }}>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 'var(--space-xs)',
                        alignItems: 'center'
                      }}>
                        {repo.language && (
                          <span
                            style={{
                              fontSize: '0.8rem',
                              padding: '4px 8px',
                              background: 'var(--accent)20',
                              color: 'var(--accent)',
                              borderRadius: 'var(--radius-sm)',
                              fontWeight: 500
                            }}
                          >
                            {repo.language}
                          </span>
                        )}
                        {getPriorityTopics(repo.topics || []).map(topic => (
                          <span
                            key={topic}
                            style={{
                              fontSize: '0.8rem',
                              padding: '4px 8px',
                              background: 'var(--border)',
                              color: 'var(--text-secondary)',
                              borderRadius: 'var(--radius-sm)'
                            }}
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
