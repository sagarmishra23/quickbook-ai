import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import BusinessList from './pages/BusinessList';
import BusinessDetails from './pages/BusinessDetails';
import BookingFlow from './pages/BookingFlow';
import AIChatbot from './components/AIChatbot';
import { useEffect, useState } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#080B16';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f8fafc';
    }
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={`ambient-bg min-h-screen font-sans pb-24 relative text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
        
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-white/[0.04] bg-white/80 dark:bg-[#080B16]/80 backdrop-blur-xl transition-colors duration-300">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 sm:py-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            
            {/* Left Action */}
            <div className="flex justify-start">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] text-slate-600 dark:text-white/40 hover:scale-110 active:scale-90 transition-all text-sm"
                title="Toggle Theme"
              >
                {isDarkMode ? '🌙' : '☀️'}
              </button>
            </div>

            {/* Logo - Centered via Grid */}
            <div className="flex flex-col items-center text-center min-w-0">
              <h1 className="text-lg sm:text-xl font-black flex items-center gap-1.5 tracking-tight whitespace-nowrap">
                <span className="text-xl sm:text-2xl drop-shadow-md leading-none">✨</span>
                <span className="text-gradient">QuickBook AI</span>
              </h1>
              <p className="text-[8px] sm:text-[9px] text-slate-400 dark:text-white/30 font-semibold tracking-[0.15em] uppercase mt-0.5 whitespace-nowrap">AI Service Assistant</p>
            </div>

            {/* Right Action */}
            <div className="flex justify-end">
              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] text-slate-500 dark:text-white/40 text-[10px] sm:text-xs font-bold">
                β
              </div>
            </div>
            
          </div>
        </header>
        
        {/* Main */}
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 min-h-[calc(100vh-70px)] relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:categoryId" element={<BusinessList />} />
            <Route path="/business/:businessId" element={<BusinessDetails />} />
            <Route path="/booking/:businessId" element={<BookingFlow />} />
          </Routes>
        </main>
        
        <AIChatbot />
      </div>
    </BrowserRouter>
  );
}

export default App;
