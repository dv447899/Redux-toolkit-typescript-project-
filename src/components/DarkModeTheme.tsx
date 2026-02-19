import { useEffect } from 'react';
import { useAppSelector } from '../app/hooks';

export default function DarkModeTheme(): null {
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return null;
}
