import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PrefsProvider } from './context/Prefs';
import { TimeProvider } from './context/Time';
import { AlarmsProvider } from './context/Alarms';
import { getAudioContext } from './utils/audio';
import Header from './components/Header';
import Footer from './components/Footer';
import AlarmOverlay from './components/AlarmOverlay';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import AlarmPage from './pages/AlarmPage';
import CountdownPage from './pages/CountdownPage';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

function AudioUnlock() {
  useEffect(() => {
    // Browsers allow sound only after a user gesture. Prepare the audio
    // engine on the first click, tap or key press.
    const unlock = () => {
      getAudioContext();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);
  return null;
}

export default function App() {
  return (
    <PrefsProvider>
      <TimeProvider>
        <AlarmsProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <AudioUnlock />
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <div className="site">
            <Header />
            <main id="main" className="site-main">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/alarm" element={<AlarmPage />} />
                <Route path="/countdown" element={<CountdownPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <AlarmOverlay />
        </BrowserRouter>
        </AlarmsProvider>
      </TimeProvider>
    </PrefsProvider>
  );
}
