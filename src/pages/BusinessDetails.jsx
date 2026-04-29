import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { businesses } from '../data/mockData';
import { askGemini } from '../lib/gemini';

export default function BusinessDetails() {
  const { businessId } = useParams();
  const navigate = useNavigate();
  const [summary, setSummary] = useState('');
  const [summarizing, setSummarizing] = useState(false);
  
  const business = businesses.find(b => b.id === businessId);
  if (!business) return <div className="p-5 text-center font-medium text-slate-500">Business not found</div>;

  const handleSummarize = async () => {
    setSummarizing(true);
    const prompt = `Summarize these reviews for ${business.name}. Provide Pros, Cons, and a short Summary.\n\nReviews: ${business.reviews.join(' | ')}`;
    const result = await askGemini(prompt);
    setSummary(result);
    setSummarizing(false);
  };

  return (
    <div className="flex flex-col min-h-screen pb-28 lg:pb-12 animate-fade-in relative z-10">
      
      {/* Desktop: Side-by-side | Mobile: Stacked */}
      <div className="lg:flex lg:gap-8 lg:mt-6">

        {/* Left: Image */}
        <div className="lg:flex-1 lg:sticky lg:top-[80px] lg:self-start relative">
          <button onClick={() => navigate(-1)} className="absolute top-4 left-4 z-20 bg-white/70 dark:bg-white/10 backdrop-blur-xl p-2.5 rounded-full shadow-lg hover:scale-105 transition-all active:scale-90 border border-white/30 dark:border-white/10">
            <svg className="w-5 h-5 text-slate-900 dark:text-slate-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="w-full h-56 sm:h-72 lg:h-[480px] bg-slate-200 relative overflow-hidden lg:rounded-3xl shadow-xl">
            <img src={business.images[0]} alt={business.name} className="w-full h-full object-cover animate-pop-in" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent lg:rounded-3xl"></div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:flex-1 lg:max-w-xl">
          <div className="px-4 sm:px-5 lg:px-0 pt-6 pb-5 lg:pb-10 -mt-8 lg:mt-0 card lg:!bg-transparent lg:dark:!bg-transparent lg:!backdrop-blur-none lg:!border-none lg:!shadow-none rounded-t-[28px] lg:rounded-none z-10 relative w-full">
            
            {/* Title + Rating */}
            <div className="flex justify-between items-start mb-2">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">{business.name}</h1>
              <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-900/30 px-3 py-1.5 rounded-xl border border-amber-100 dark:border-amber-700/30 mt-1 shadow-sm flex-shrink-0 ml-3">
                <span className="text-amber-600 dark:text-amber-400 font-black text-base lg:text-lg">{business.rating}</span>
                <span className="text-amber-500 text-base lg:text-lg"></span>
              </div>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm lg:text-base mb-5 sm:mb-6 font-medium leading-relaxed">{business.description}</p>
            
            {/* Multi-platform Ratings */}
            <div className="flex gap-4 mb-6 sm:mb-8 py-4 border-y border-slate-200/60 dark:border-slate-700/40">
              {[
                { name: 'Google', val: business.ratings.google },
                { name: 'Zomato', val: business.ratings.zomato },
                { name: 'Justdial', val: business.ratings.justdial },
              ].map((r, i) => (
                <React.Fragment key={r.name}>
                  {i > 0 && <div className="w-[1px] bg-slate-200/60 dark:bg-slate-700/40"></div>}
                  <div className="flex flex-col items-center flex-1">
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">{r.name}</span>
                    <span className="text-base sm:text-lg lg:text-xl font-black text-slate-800 dark:text-slate-200">{r.val || ''}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* Services */}
            <h3 className="font-black text-slate-900 dark:text-slate-100 text-base sm:text-lg lg:text-xl mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
              Services Offered
            </h3>
            <div className="flex flex-col gap-2.5 sm:gap-3 mb-6 sm:mb-8">
              {business.services.map((s, i) => (
                <div key={i} className="card flex justify-between items-center p-4 lg:p-5 !rounded-2xl hover:!shadow-[0_10px_30px_-8px_rgba(124,58,237,0.15)]" style={{ animationDelay: `${i * 80}ms` }}>
                  <span className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-200">{s}</span>
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full border border-emerald-100 dark:border-emerald-800/30">Available</span>
                </div>
              ))}
            </div>

            {/* AI Review Insights */}
            <h3 className="font-black text-slate-900 dark:text-slate-100 text-base sm:text-lg lg:text-xl mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full"></span>
              Smart Review Insights
            </h3>
            <div className="card p-5 lg:p-6 !rounded-2xl sm:!rounded-3xl relative overflow-hidden mb-4 !bg-gradient-to-br !from-indigo-50/80 !to-purple-50/80 dark:!from-indigo-900/20 dark:!to-purple-900/20 !border-indigo-100/50 dark:!border-indigo-800/30">
              <div className="absolute -right-4 -top-4 text-6xl opacity-10 pointer-events-none"></div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 relative z-10 gap-2">
                <span className="text-xs sm:text-sm font-black text-indigo-900 dark:text-indigo-100 flex items-center gap-1.5">
                   AI Analysis
                </span>
                <button 
                  onClick={handleSummarize}
                  disabled={summarizing || summary}
                  className="btn-glow text-xs px-4 py-2 disabled:opacity-50 disabled:!shadow-none disabled:hover:!scale-100"
                >
                  {summarizing ? <span className="animate-pulse">Thinking...</span> : summary ? ' Analyzed' : 'Get AI Insights'}
                </button>
              </div>
              
              {summary && (
                <div className="mt-4 p-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl text-xs sm:text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed animate-fade-in shadow-sm font-medium border border-white dark:border-slate-700">
                  {summary}
                </div>
              )}
              {!summary && !summarizing && (
                <p className="text-[10px] sm:text-xs font-medium text-indigo-600/70 dark:text-indigo-300/70 italic mt-1 relative z-10">Get an instant, AI-generated summary of customer pros and cons.</p>
              )}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:block mt-8">
              <Link to={`/booking/${business.id}`} className="btn-glow w-full py-4 text-lg tracking-wide text-center block">
                Book Instantly &gt; 
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 sm:p-5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-100/50 dark:border-slate-800/50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_30px_rgba(0,0,0,0.4)] z-20 md:max-w-md md:left-1/2 md:-translate-x-1/2 lg:hidden">
        <Link to={`/booking/${business.id}`} className="btn-glow w-full py-3.5 sm:py-4 text-base sm:text-lg tracking-wide text-center block">
          Book Instantly &gt; 
        </Link>
      </div>
    </div>
  );
}


