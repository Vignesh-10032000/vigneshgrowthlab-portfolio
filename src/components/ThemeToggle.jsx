import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

const key = 'vgl:theme';
const readTheme = () => document.documentElement.dataset.theme;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event('vgl:themechange'));
}

function subscribe(update) {
  function syncTab(event) {
    if ((event.key === key || event.key === null) && event.storageArea === window.localStorage) {
      applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
    }
  }
  window.addEventListener('vgl:themechange', update);
  window.addEventListener('storage', syncTab);
  return () => {
    window.removeEventListener('vgl:themechange', update);
    window.removeEventListener('storage', syncTab);
  };
}

export default function ThemeToggle({ showLabel = false }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => null);
  const dark = theme === 'dark';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

  function toggle() {
    const next = dark ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(key, next);
    } catch { /* The current page still works without storage. */ }
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      disabled={!theme}
      onClick={toggle}
    >
      {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
      {showLabel && label}
    </button>
  );
}
