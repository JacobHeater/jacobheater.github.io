'use client';

import { useState, useEffect, useLayoutEffect } from 'react';
import { Tooltip } from 'react-tooltip';
import { SwipeableDrawer, Switch } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { sitetree } from '@/app/models/sitetree/sitetree';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { switchSx } from './components/switch-styles';
import { IconButton } from './components/button';
import ThemeContext from './theme-context';

const THEME_STORAGE_KEY = 'jacobheater-theme';

export default function LayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<string>('dark');
  const [mounted, setMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (url: string) =>
    url === '/' ? pathname === '/' : pathname?.startsWith(url);

  useLayoutEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setTheme(savedTheme);
    }
    document.body.classList.remove('dark', 'light');
    document.body.classList.add(savedTheme || 'dark');
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    document.body.classList.remove('dark', 'light');
    document.body.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    const handleBeforePrint = () => {
      document.body.classList.remove('dark', 'light');
      document.body.classList.add('light');
    };

    const handleAfterPrint = () => {
      document.body.classList.remove('dark', 'light');
      document.body.classList.add(theme);
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);

    window.localStorage.setItem(THEME_STORAGE_KEY, theme);

    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  return (
    <>
      <ThemeContext.Provider
        value={{
          theme,
          setTheme,
        }}>
        {/* mui-fixed: MUI pads this by the scrollbar width while a dialog hides the scrollbar.
            The inner row keeps the centered nav inside that padding, so nothing shifts. */}
        <header className="mui-fixed no-print fixed top-0 left-0 right-0 p-4 bg-background/85 backdrop-blur-md z-10 border-b border-border neon-rule-bottom">
          <div className="relative flex justify-between items-center">
            <Link
              href="/"
              className="text-primary text-2xl md:text-4xl cursive cursor-pointer select-none hover:text-secondary transition-colors duration-150 rounded-sm">
              Jacob Heater
            </Link>
            <nav className="absolute hidden md:block left-1/2 transform -translate-x-1/2">
              <div className="flex gap-1">
                {sitetree.map((entry) => (
                  <Link
                    key={entry.url}
                    href={entry.url}
                    aria-current={isActive(entry.url) ? 'page' : undefined}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      isActive(entry.url)
                        ? 'text-primary bg-primary-soft hover:text-primary'
                        : 'text-muted hover:bg-surface hover:text-foreground'
                    }`}>
                    {entry.displayText}
                  </Link>
                ))}
              </div>
            </nav>
            <div className="flex md:hidden">
              <IconButton
                aria-label="Open menu"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerOpen(true)}>
                <MenuIcon aria-hidden="true" />
              </IconButton>
            </div>
            <div className="flex items-center gap-1 text-muted">
              <Tooltip
                id="toggle-theme-tooltip"
                content={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="no-print invisible md:visible"
                // Same colors as the definition tooltips (.tooltip-content)
                opacity={1}
                style={{
                  backgroundColor: 'var(--foreground)',
                  color: 'var(--background)',
                }}
              />
              <LightModeIcon aria-hidden="true" fontSize="small" />
              {mounted ? (
                <Switch
                  data-tooltip-id="toggle-theme-tooltip"
                  size="medium"
                  checked={theme === 'dark'}
                  onChange={toggleTheme}
                  inputProps={{ 'aria-label': 'Toggle dark mode' }}
                  sx={switchSx}
                />
              ) : (
                <span
                  className="inline-flex items-center justify-center"
                  style={{ width: 58, height: 38 }}>
                  <span
                    className="relative rounded-full opacity-40"
                    style={{
                      width: 34,
                      height: 14,
                      backgroundColor: 'currentColor',
                    }}>
                    <span
                      className="theme-skeleton-thumb absolute rounded-full shadow-md"
                      style={{
                        width: 20,
                        height: 20,
                        top: -3,
                        backgroundColor: 'var(--foreground)',
                        opacity: 0.6,
                      }}
                    />
                  </span>
                </span>
              )}
              <DarkModeIcon aria-hidden="true" fontSize="small" />
            </div>
          </div>
        </header>
        {/* The one place page width is set. Pages fill it, so content does not shift between them. */}
        <main className="flex-grow flex-shrink-0 py-10 pt-[72px] print:pt-0 print:py-0 w-[90vw] max-w-3xl print:w-[95vw] print:max-w-none mx-auto">
          {children}
        </main>
        <SwipeableDrawer
          open={drawerOpen}
          onOpen={() => setDrawerOpen(true)}
          onClose={() => setDrawerOpen(false)}
          className="no-print md:hidden"
          slotProps={{
            backdrop: {
              className: 'backdrop-blur-sm',
            },
          }}
          PaperProps={{
            className: `w-[85vw] max-w-sm !bg-background !bg-none !text-foreground border-r border-border print:m-0 print:p-0 shadow-xl`,
          }}>
          <div className="relative flex justify-between items-center px-6 py-4 border-b border-border neon-rule-bottom">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="text-primary text-3xl cursive select-none hover:text-secondary transition-colors duration-150 rounded-sm">
              Jacob Heater
            </Link>
            <IconButton
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}>
              <CloseIcon aria-hidden="true" />
            </IconButton>
          </div>
          <nav className="flex flex-col px-6 pt-8">
            {sitetree.map((entry) => {
              const active = isActive(entry.url);
              return (
                <Link
                  key={entry.url}
                  href={entry.url}
                  aria-current={active ? 'page' : undefined}
                  className={`group flex items-center gap-3 py-2.5 text-lg font-medium no-underline transition-colors duration-150 ease-out ${
                    active
                      ? 'text-primary hover:text-primary'
                      : 'text-foreground hover:text-primary'
                  }`}
                  onClick={() => setDrawerOpen(false)}>
                  {/* Neon marker beside the current page */}
                  <span
                    aria-hidden="true"
                    className={`h-5 w-0.5 rounded-full transition-colors duration-150 ease-out ${
                      active
                        ? 'bg-primary dark:shadow-[0_0_8px_var(--primary)]'
                        : 'bg-border group-hover:bg-primary/40'
                    }`}
                  />
                  <entry.icon
                    aria-hidden="true"
                    fontSize="small"
                    className={
                      active
                        ? ''
                        : 'text-muted transition-colors duration-150 ease-out group-hover:text-primary'
                    }
                  />
                  {entry.displayText}
                </Link>
              );
            })}
          </nav>
        </SwipeableDrawer>
      </ThemeContext.Provider>
    </>
  );
}
