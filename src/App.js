import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

import logoImg from './assets/logo.png';


import bannerApp from './assets/app/bannerApp.png';


import PolicyPage from './PolicyPage';

function Header() {
  const location = useLocation();
  const isPolicyPage = location.pathname === '/policy';

  return (
      <header className="header">
          <div className="container header-container">
            <div className="header-left">
              <div className="logo-wrapper">
                <img src={logoImg} alt="Cast to TV: Screen Mirror" className="logo-img" />
                <span className="studio-name">Cast to TV: Screen Mirror</span>
              </div>
            </div>

            {!isPolicyPage && (
              <nav className="nav">
                <Link to="/" className="nav-link">HOME</Link>
                <Link to="/policy" className="nav-link">POLICY</Link>
              </nav>
            )}
          </div>
        </header>
  );
}

function HomePage() {
  return (
    <>
      <section id="about" className="section about">
        <div className="container about-row">
          <div className="about-text-container">
            <h2 className="highlight-title">Cast to TV: Screen Mirror</h2>
            <p className="about-text">Cast to TV: Screen Mirror lets you stream photos, videos, and music from your phone to a smart TV, and mirror your screen in just a few taps. It works over your local Wi-Fi network with popular devices such as Chromecast, Roku, Fire TV, and DLNA-enabled TVs. The app is designed with privacy and simplicity in mind — your media stays on your own device and network, with a clean interface and a fast, reliable casting experience.
            </p>
          </div>
          <div className="about-img-container">
            <img src={bannerApp} alt="Cast to TV: Screen Mirror" className="about-img" />
          </div>
        </div>
      </section>

    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/policy" element={<PolicyPage />} />
        </Routes>
        <footer className="footer">
          <div className="container text-center">
            <p>&copy; {new Date().getFullYear()} Cast to TV: Screen Mirror. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
