import React, { useState, useRef } from 'react';

const SEGMENTS = [
  { label: '10% Off', color: '#7C3AED', value: '10%' },
  { label: 'Try Again', color: '#1E293B', value: null },
  { label: '50 Off', color: '#2563EB', value: '50' },
  { label: '15% Off', color: '#7C3AED', value: '15%' },
  { label: 'Free Consult', color: '#059669', value: 'FREE' },
  { label: '5% Off', color: '#2563EB', value: '5%' },
];

// Weighted: Try Again gets more weight, Free Consult least
const WEIGHTS = [20, 30, 15, 10, 5, 20];

function getWeightedIndex() {
  const totalWeight = WEIGHTS.reduce((a, b) => a + b, 0);
  let rand = Math.random() * totalWeight;
  for (let i = 0; i < WEIGHTS.length; i++) {
    rand -= WEIGHTS[i];
    if (rand <= 0) return i;
  }
  return 0;
}

export default function SpinWheel() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef(null);

  const handleSpin = () => {
    if (spinning || hasSpun) return;
    setSpinning(true);
    setResult(null);

    const winIndex = getWeightedIndex();
    const segAngle = 360 / SEGMENTS.length;
    // Spin 5 full rotations + land on the winning segment
    const targetAngle = 360 * 5 + (360 - winIndex * segAngle - segAngle / 2);
    
    setRotation(prev => prev + targetAngle);

    setTimeout(() => {
      setSpinning(false);
      setHasSpun(true);
      setResult(SEGMENTS[winIndex]);
      if (SEGMENTS[winIndex].value) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      }
    }, 4000);
  };

  const resetWheel = () => {
    setHasSpun(false);
    setResult(null);
    setRotation(0);
  };

  const segAngle = 360 / SEGMENTS.length;

  return (
    <div className="flex flex-col items-center gap-5 sm:gap-6">
      {/* Wheel Container */}
      <div className="relative">
        {/* Pointer */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-purple-500 drop-shadow-lg"></div>
        </div>

        {/* Wheel */}
        <div
          ref={wheelRef}
          className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full relative shadow-[0_0_60px_rgba(124,58,237,0.3)] border-4 border-white/20"
          style={{
            background: `conic-gradient(${SEGMENTS.map((seg, i) => `${seg.color} ${i * segAngle}deg ${(i + 1) * segAngle}deg`).join(', ')})`,
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
          }}
        >
          {SEGMENTS.map((seg, i) => {
            const angle = i * segAngle + segAngle / 2;
            return (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-[48%] h-6 -translate-y-1/2 origin-left flex items-center justify-end pr-2 sm:pr-4 lg:pr-5 pointer-events-none"
                style={{ transform: `rotate(${angle - 90}deg)` }}
              >
                <span className="text-white font-bold text-[9px] sm:text-[10px] lg:text-xs drop-shadow-md whitespace-nowrap tracking-wide">
                  {seg.label}
                </span>
              </div>
            );
          })}

          {/* Center circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white dark:bg-slate-900 shadow-lg z-10 flex items-center justify-center border-2 border-purple-200 dark:border-purple-800">
            <span className="text-base sm:text-lg"></span>
          </div>
        </div>

        {/* Confetti */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-visible">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 30}%`,
                  width: `${6 + Math.random() * 6}px`,
                  height: `${6 + Math.random() * 6}px`,
                  backgroundColor: ['#7C3AED', '#3B82F6', '#EC4899', '#F59E0B', '#10B981'][Math.floor(Math.random() * 5)],
                  borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                  animationDelay: `${Math.random() * 0.5}s`,
                  animationDuration: `${1 + Math.random()}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Spin Button */}
      {!hasSpun ? (
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="btn-glow px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {spinning ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
              Spinning...
            </span>
          ) : ' Spin & Save!'}
        </button>
      ) : (
        <div className="flex flex-col items-center gap-3 animate-pop-in">
          {result?.value ? (
            <>
              <div className="text-center">
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium"> You won!</p>
                <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent mt-1">
                  {result.label}
                </p>
              </div>
              <div className="flex items-center gap-2 bg-purple-50 dark:bg-purple-900/30 px-4 py-2 rounded-full border border-purple-200 dark:border-purple-700/50">
                <span className="text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-300"> Coupon applied at checkout</span>
              </div>
            </>
          ) : (
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Better luck next time! </p>
          )}
          <button onClick={resetWheel} className="text-xs text-slate-400 hover:text-purple-500 transition-colors underline underline-offset-2">
            Spin again
          </button>
        </div>
      )}
    </div>
  );
}


