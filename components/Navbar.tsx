'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navLinks: Array<{
  href: string;
  label: string;
  sections?: Array<{ id: string; label: string }>;
}> = [
  { href: '/experience', label: 'Experience', sections: [
    { id: 'professional-experience', label: 'Professional Experience' },
    { id: 'independent-ventures', label: 'Independent Ventures' },
    { id: 'recommendations', label: 'Recommendations' },
  ] },
  { href: '/education', label: 'Education', sections: [
    { id: 'degrees', label: 'Degrees' },
    { id: 'certifications', label: 'Certifications' },
  ] },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About', sections: [
    { id: 'introduction', label: 'Introduction' },
    { id: 'technical-skills', label: 'Technical Skills' },
    { id: 'beyond-the-keyboard', label: 'Beyond the Keyboard' },
  ] },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const dropdownButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverOpenedDropdown = useRef<string | null>(null);

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = prefersDark ? 'dark' : 'light';
      setTheme(initialTheme);
      document.documentElement.setAttribute('data-theme', initialTheme);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen && !openDropdown) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (openDropdown) {
          hoverOpenedDropdown.current = null;
          setOpenDropdown(null);
          dropdownButtonRefs.current[openDropdown]?.focus();
        } else {
          setMobileMenuOpen(false);
          mobileMenuButtonRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setMobileMenuOpen(false);
        setOpenDropdown(null);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen, openDropdown]);

  const closeMenus = () => {
    hoverOpenedDropdown.current = null;
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const isActive = (path: string) => pathname === path;

  return (
    <nav ref={navRef} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(13, 13, 13, 0.8)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition: 'all 0.2s',
      height: 'var(--nav-height)'
    }}>
      <div className="container" style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-sm)',
          textDecoration: 'none',
          cursor: 'pointer'
        }}>
          <div style={{
            fontWeight: 700,
            fontSize: '1.5rem',
            color: 'var(--text)',
            letterSpacing: '-0.02em'
          }}>
            LMN
          </div>
        </Link>

        {isMobile ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <button
              onClick={toggleTheme}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '1.2rem',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                transition: 'color 0.2s'
              }}
              aria-label="Toggle theme"
            >
              <i className={theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill'}></i>
            </button>
            <button
              ref={mobileMenuButtonRef}
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setOpenDropdown(null);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text)',
                cursor: 'pointer',
                fontSize: '1.35rem',
                padding: 0,
                display: 'flex',
                alignItems: 'center'
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              <i className={mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'}></i>
            </button>
          </div>
        ) : (
          <div style={{
            display: 'flex',
            gap: 'var(--space-2xl)',
            alignItems: 'center'
          }}>
            {navLinks.map((link) => (
              <div
                key={link.href}
                className={styles.navItem}
                onPointerEnter={(event) => {
                  if (link.sections && event.pointerType === 'mouse') {
                    if (openDropdown !== link.href) {
                      hoverOpenedDropdown.current = link.href;
                    }
                    setOpenDropdown(link.href);
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse') {
                    hoverOpenedDropdown.current = null;
                    setOpenDropdown((current) => current === link.href ? null : current);
                  }
                }}
              >
                <Link
                  href={link.href}
                  className={`${styles.navLink} ${isActive(link.href) ? styles.active : ''}`}
                  onClick={closeMenus}
                >
                  {link.label}
                </Link>
                {link.sections && (
                  <>
                    <button
                      ref={(el) => { dropdownButtonRefs.current[link.href] = el; }}
                      type="button"
                      className={styles.dropdownToggle}
                      aria-label={`${link.label} sections`}
                      aria-expanded={openDropdown === link.href}
                      aria-controls={`sections-${link.href.slice(1)}`}
                      onClick={(event) => {
                        if (event.detail > 0 && hoverOpenedDropdown.current === link.href) {
                          hoverOpenedDropdown.current = null;
                          setOpenDropdown(link.href);
                        } else {
                          setOpenDropdown((current) => current === link.href ? null : link.href);
                        }
                      }}
                    >
                      <i className={`bi bi-chevron-down ${openDropdown === link.href ? styles.chevronOpen : ''}`} aria-hidden="true" />
                    </button>
                    <div
                      id={`sections-${link.href.slice(1)}`}
                      className={styles.dropdown}
                      hidden={openDropdown !== link.href}
                    >
                      {link.sections.map((section) => (
                        <Link key={section.id} href={`${link.href}#${section.id}`} onClick={closeMenus}>
                          {section.label}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
            <button
              onClick={toggleTheme}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '1.25rem',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
              aria-label="Toggle theme"
            >
              <i className={theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill'}></i>
            </button>
          </div>
        )}
      </div>

      {isMobile && mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          ref={mobileMenuRef}
          style={{
            position: 'absolute',
            top: 'var(--nav-height)',
            left: 0,
            right: 0,
            background: 'var(--bg)',
            borderBottom: '1px solid var(--border)',
            boxShadow: '0 10px 24px rgba(0, 0, 0, 0.16)',
            maxHeight: 'calc(100dvh - var(--nav-height))',
            overflowY: 'auto'
          }}
        >
          <div className="container" style={{ paddingTop: 'var(--space-sm)', paddingBottom: 'var(--space-md)' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className={styles.mobileItem}
                >
                  <div className={styles.mobileRow}>
                    <Link
                      href={link.href}
                      className={`${styles.mobileLink} ${isActive(link.href) ? styles.active : ''}`}
                      onClick={closeMenus}
                    >
                      {link.label}
                    </Link>
                    {link.sections && (
                      <button
                        ref={(el) => { dropdownButtonRefs.current[link.href] = el; }}
                        type="button"
                        className={styles.mobileToggle}
                        aria-label={`${link.label} sections`}
                        aria-expanded={openDropdown === link.href}
                        aria-controls={`mobile-sections-${link.href.slice(1)}`}
                        onClick={() => setOpenDropdown((current) => current === link.href ? null : link.href)}
                      >
                        <i className={`bi bi-chevron-down ${openDropdown === link.href ? styles.chevronOpen : ''}`} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {link.sections && (
                    <div
                      id={`mobile-sections-${link.href.slice(1)}`}
                      className={styles.mobileSections}
                      hidden={openDropdown !== link.href}
                    >
                      {link.sections.map((section) => (
                        <Link key={section.id} href={`${link.href}#${section.id}`} onClick={closeMenus}>
                          {section.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
