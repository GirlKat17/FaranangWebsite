import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/components/Home';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import { type TabId } from '@/data';

function App() {
  const [tab, setTab] = useState<TabId>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab]);

  return (
    <div className="min-h-screen bg-white">
      <Header active={tab} onNavigate={setTab} />
      <main>
        {tab === 'home' && <Home onNavigate={setTab} />}
        {tab === 'about' && <About onNavigate={setTab} />}
        {tab === 'gallery' && <Gallery onNavigate={setTab} />}
        {tab === 'contact' && <Contact onNavigate={setTab} />}
      </main>
      <Footer onNavigate={setTab} />
    </div>
  );
}

export default App;
