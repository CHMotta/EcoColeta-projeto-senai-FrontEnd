import { useState, useEffect } from 'react';
import './styles.css';

export const ColorSchemeToggle = () => {
  const [scheme, setScheme] = useState<'cyan' | 'purple'>('cyan');

  useEffect(() => {
    const savedScheme = localStorage.getItem('ecocoleta-color-scheme') as 'cyan' | 'purple';
    if (savedScheme) {
      setScheme(savedScheme);
      document.body.setAttribute('data-color-scheme', savedScheme);
    }
  }, []);

  const toggleScheme = () => {
    const newScheme = scheme === 'cyan' ? 'purple' : 'cyan';
    setScheme(newScheme);
    document.body.setAttribute('data-color-scheme', newScheme);
    localStorage.setItem('ecocoleta-color-scheme', newScheme);
  };

  return (
    <button
      className="color-scheme-toggle"
      onClick={toggleScheme}
      aria-label="Alternar esquema de cores"
    >
      <div className={`color-indicator ${scheme}`} />
    </button>
  );
};
