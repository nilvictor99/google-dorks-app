import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Operators from './pages/Operators';
import Builder from './pages/Builder';
import Examples from './pages/Examples';
import Engines from './pages/Engines';
import History from './pages/History';
import Defensive from './pages/Defensive';
import CanaryTokens from './pages/CanaryTokens';
import About from './pages/About';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1b232d',
            color: '#e6edf3',
            border: '1px solid rgba(230,237,243,0.12)',
            fontFamily: 'Space Grotesk, sans-serif',
          },
          success: { iconTheme: { primary: '#00ff41', secondary: '#06110a' } },
        }}
      />
      <ScrollToTop />
      <Header />
      <main id="contenido" tabIndex={-1} className="shell min-h-[60vh] py-10 sm:py-14">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/operators" element={<Operators />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/examples" element={<Examples />} />
          <Route path="/engines" element={<Engines />} />
          <Route path="/history" element={<History />} />
          <Route path="/defensive" element={<Defensive />} />
          <Route path="/canary" element={<CanaryTokens />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
