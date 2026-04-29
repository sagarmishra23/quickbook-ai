import React, { useEffect, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { businesses, categories } from '../data/mockData';

export default function BusinessList() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  
  const category = categories.find(c => c.id === categoryId);
  const categoryBusinesses = businesses.filter(b => b.categoryId === categoryId);

  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const recommendedId = queryParams.get('recommend');
  const recommendedRef = useRef(null);

  useEffect(() => {
    if (recommendedId && recommendedRef.current) {
      setTimeout(() => {
        recommendedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 500);
    }
  }, [recommendedId]);

  if (!category) return <div className="p-5 text-center font-medium text-slate-500">Category not found</div>;

  return (
    <div className="flex flex-col min-h-screen pb-10 animate-fade-in relative z-10">
      {/* Header */}
      <header className="py-4 lg:py-5 flex items-center sticky top-[56px] sm:top-[62px] z-20">
        <button onClick={() => navigate(-1)} className="mr-3 p-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-xl shadow-sm border border-slate-100/80 dark:border-white/10 hover:scale-105 transition-all active:scale-95">
          <svg className="w-5 h-5 text-slate-700 dark:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <span className="text-2xl lg:text-3xl">{category.icon}</span> {category.name} Services
        </h1>
      </header>

      {/* Stagger Grid */}
      <div className="pt-2">
        {categoryBusinesses.length === 0 ? (
          <div className="text-center py-10 text-slate-500 dark:text-slate-400 font-medium card">
            No services found
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
            {categoryBusinesses.map((business, index) => {
              const isRecommended = business.id === recommendedId;
              return (
              <Link 
                to={`/business/${business.id}`} 
                key={business.id}
                ref={isRecommended ? recommendedRef : null}
                className={`group card-glow overflow-hidden animate-stagger ${
                  isRecommended 
                    ? 'ring-2 ring-purple-500 shadow-xl scale-[1.02] !border-purple-500/50 animate-glow-pulse' 
                    : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="h-40 sm:h-44 md:h-48 lg:h-52 w-full bg-slate-200 dark:bg-[#0B1121] relative overflow-hidden">
                  <img 
                    src={business.images[0]} 
                    alt={business.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-3 left-3">
                    {isRecommended ? (
                      <span className="text-[10px] sm:text-xs px-2.5 py-1 rounded-full bg-purple-500/30 text-purple-200 border border-purple-400/30 tracking-wider font-bold shadow-sm backdrop-blur-md">✨ Best match for you</span>
                    ) : (
                      <span className="text-[10px] sm:text-xs px-2.5 py-1 rounded-full bg-green-500/30 text-green-200 border border-green-400/30 tracking-wider font-bold shadow-sm backdrop-blur-md"> AI RECOMMENDED</span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 lg:p-6">
                  <div className="flex justify-between items-start mb-1.5">
                    <h2 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors leading-tight">{business.name}</h2>
                    <div className="flex items-center gap-1 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20 ml-2 flex-shrink-0">
                      <span className="text-amber-600 dark:text-amber-400 font-black text-xs sm:text-sm">{business.rating}</span>
                      <span className="text-amber-500 text-xs sm:text-sm"></span>
                    </div>
                  </div>
                  {isRecommended && (
                    <p className="text-[11px] text-purple-400 dark:text-purple-300 font-medium mb-1.5 flex items-center gap-1.5">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span>
                      Recommended based on your query
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-3 sm:mb-4 font-medium leading-relaxed line-clamp-2">{business.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {business.services.slice(0, 2).map((s, i) => (
                      <span key={i} className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg">
                        {s}
                      </span>
                    ))}
                    {business.services.length > 2 && (
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg">
                        +{business.services.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            )})}
          </div>
        )}
      </div>
    </div>
  );
}


