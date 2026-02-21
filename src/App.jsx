import React, { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Projects from './Pages/Projects';
import Contact from './Pages/Contact';
import PageNotFound from './Pages/PageNotFound';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.body.style.background =
      theme === 'light' ? '#f0f0f0' : '#0a0a0a';
    document.body.style.color = theme === 'light' ? '#000' : '#dcdcdc';
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <div style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home name="Aiswarya" bio="MERN Stack Developer" />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
