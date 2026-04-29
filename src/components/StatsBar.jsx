import React, { useState, useEffect, useRef } from 'react';

// Animated counter hook
function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref };
}

export default function StatsBar() {
  const stat1 = useCountUp(12000);
  const stat2 = useCountUp(48);
  const stat3 = useCountUp(500);

  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      <div ref={stat1.ref} className="card p-3 sm:p-4 lg:p-5 text-center">
        <p className="text-xl sm:text-2xl lg:text-3xl font-black bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
          {stat1.count >= 1000 ? `${(stat1.count / 1000).toFixed(stat1.count >= 10000 ? 0 : 1)}K+` : stat1.count}
        </p>
        <p className="text-[9px] sm:text-[10px] lg:text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mt-1">Bookings</p>
      </div>
      <div ref={stat2.ref} className="card p-3 sm:p-4 lg:p-5 text-center">
        <p className="text-xl sm:text-2xl lg:text-3xl font-black bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
          {(stat2.count / 10).toFixed(1)}
        </p>
        <p className="text-[9px] sm:text-[10px] lg:text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mt-1">Avg Rating</p>
      </div>
      <div ref={stat3.ref} className="card p-3 sm:p-4 lg:p-5 text-center">
        <p className="text-xl sm:text-2xl lg:text-3xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
          {stat3.count}+
        </p>
        <p className="text-[9px] sm:text-[10px] lg:text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mt-1">Services</p>
      </div>
    </div>
  );
}


