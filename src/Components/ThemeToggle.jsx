import React from 'react';

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      style={{
        background: theme === 'light' ? '#fff' : 'rgba(255,255,255,0.1)',
        color: theme === 'light' ? '#000' : '#00eaff',
        border: '1px solid #00eaff',
        padding: '6px 18px',
        borderRadius: '20px',
        cursor: 'pointer',
        backdropFilter: 'blur(8px)',
        transition: '0.3s',
        fontWeight: '600',
      }}
      onMouseEnter={(e) => {
        e.target.style.background = '#00eaff';
        e.target.style.color = '#000';
        e.target.style.boxShadow = '0 0 10px #00eaff';
      }}
      onMouseLeave={(e) => {
        e.target.style.background =
          theme === 'light' ? '#fff' : 'rgba(255,255,255,0.1)';
        e.target.style.color = theme === 'light' ? '#000' : '#00eaff';
        e.target.style.boxShadow = 'none';
      }}
    >
      {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
    </button>
  );
}

export default ThemeToggle;
