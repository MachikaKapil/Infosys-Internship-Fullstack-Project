import './ThemeToggle.css';
import { useState } from 'react';

function ThemeToggle() {
  document.body.classList.toggle('dark-mode');


  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    document.body.className = dark ? 'light' : 'dark';
    setDark(!dark);
  };

  return (
    <div className="theme-toggle">
      <button onClick={toggleTheme}>
        Switch to {dark ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  );
}

export default ThemeToggle;

