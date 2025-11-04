'use client';

import { useState, useEffect, useRef } from 'react';

// Available themes from solanke-themes package
const THEMES = [
  { name: 'luxury', label: 'Luxury Green', icon: '🌿', description: 'Elegant forest green' },
  { name: 'corporate', label: 'Corporate Blue', icon: '💼', description: 'Professional blue-gray' },
  { name: 'shadcn', label: 'Shadcn Dark', icon: '🌑', description: 'Modern black & white' },
  { name: 'luxury-dark', label: 'Luxury Dark', icon: '🌲', description: 'Dark forest theme' },
  { name: 'corporate-dark', label: 'Corporate Dark', icon: '🏢', description: 'Dark corporate' },
];

export default function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState('luxury');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('solanke-theme') || 'luxury';
    setCurrentTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const applyTheme = (theme: string) => {
    const html = document.documentElement;
    
    // Remove dark class
    html.classList.remove('dark');
    
    // Handle dark mode themes
    if (theme.includes('-dark')) {
      const baseTheme = theme.replace('-dark', '');
      html.setAttribute('data-color-theme', baseTheme);
      html.classList.add('dark');
    } else {
      html.setAttribute('data-color-theme', theme);
    }
    
    // Save to localStorage
    localStorage.setItem('solanke-theme', theme);
  };

  const handleThemeChange = (themeName: string) => {
    setCurrentTheme(themeName);
    applyTheme(themeName);
    setIsOpen(false);
  };

  const currentThemeObj = THEMES.find(t => t.name === currentTheme) || THEMES[0];

  return (
    <div className="theme-toggle" style={{ position: 'relative' }} ref={dropdownRef}>
      <button
        className="btn btn-secondary btn-sm"
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          minWidth: '140px',
          justifyContent: 'space-between'
        }}
        aria-label="Change theme"
        aria-expanded={isOpen}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>{currentThemeObj.icon}</span>
          <span>{currentThemeObj.label}</span>
        </span>
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>
      
      {isOpen && (
        <div 
          className="theme-dropdown"
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: '0.5rem',
            backgroundColor: 'var(--theme-cream, white)',
            border: '1px solid var(--theme-mint, #ddd)',
            borderRadius: '0.5rem',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            minWidth: '240px',
            zIndex: 1000,
            overflow: 'hidden'
          }}
          role="menu"
        >
          {THEMES.map((theme) => (
            <button
              key={theme.name}
              onClick={() => handleThemeChange(theme.name)}
              className={currentTheme === theme.name ? 'active' : ''}
              role="menuitem"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                width: '100%',
                padding: '0.75rem 1rem',
                border: 'none',
                background: currentTheme === theme.name ? 'var(--theme-sage, #6B8F71)' : 'transparent',
                color: currentTheme === theme.name ? 'white' : 'var(--theme-darkest, black)',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'background-color 0.2s',
                borderBottom: '1px solid var(--theme-mint, #eee)'
              }}
              onMouseEnter={(e) => {
                if (currentTheme !== theme.name) {
                  e.currentTarget.style.backgroundColor = 'var(--theme-cream, #f5f5f5)';
                }
              }}
              onMouseLeave={(e) => {
                if (currentTheme !== theme.name) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
                <span style={{ fontSize: '1.3rem' }}>{theme.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600' }}>{theme.label}</div>
                  <div style={{ 
                    fontSize: '0.75rem', 
                    opacity: 0.8,
                    marginTop: '0.15rem' 
                  }}>
                    {theme.description}
                  </div>
                </div>
                {currentTheme === theme.name && (
                  <span style={{ fontSize: '1.1rem' }}>✓</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

