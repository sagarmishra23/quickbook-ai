import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { businesses } from '../data/mockData';

export default function BookingFlow() {
  const { businessId } = useParams();
  const navigate = useNavigate();
  const business = businesses.find(b => b.id === businessId);
  const [selectedService, setSelectedService] = useState(() => business?.services[0] || '');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!business) return <div className="p-5 text-center font-medium text-slate-500">Business not found</div>;

  const handleConfirm = () => {
    if (!selectedService || !selectedTime) return;
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-70px)] p-6 sm:p-8 animate-fade-in text-center relative z-10">
        {/* Success confetti */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${Math.random() * 20}%`,
                width: `${8 + Math.random() * 8}px`,
                height: `${8 + Math.random() * 8}px`,
                backgroundColor: ['#7C3AED', '#3B82F6', '#EC4899', '#F59E0B', '#10B981'][Math.floor(Math.random() * 5)],
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                animationDelay: `${Math.random() * 0.8}s`,
                animationDuration: `${1.5 + Math.random() * 1}s`,
              }}
            />
          ))}
        </div>

        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mb-6 sm:mb-8 shadow-[0_8px_30px_-5px_rgba(34,197,94,0.3)] animate-pop-in relative z-10">
          <svg className="w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-green-600 mb-2 sm:mb-3 tracking-tight relative z-10">🎉 Booking Confirmed!</h1>
        <p className="text-slate-500 dark:text-slate-400 font-bold mb-5 leading-relaxed max-w-sm text-sm sm:text-base lg:text-lg relative z-10">
          Your slot is reserved.
        </p>
        <div className="card p-5 !rounded-2xl w-full max-w-sm mb-8 relative z-10 text-left">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600 dark:text-green-400 mb-3">Booking summary</p>
          <div className="space-y-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <p><span className="text-slate-950 dark:text-white">Business:</span> {business.name}</p>
            <p><span className="text-slate-950 dark:text-white">Service:</span> {selectedService}</p>
            <p><span className="text-slate-950 dark:text-white">Time:</span> {selectedTime}</p>
          </div>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="btn-glow w-full max-w-xs py-3.5 sm:py-4 text-sm sm:text-base relative z-10"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-28 lg:pb-12 animate-fade-in relative z-10">
      <div className="lg:max-w-2xl lg:mx-auto lg:w-full lg:mt-10 lg:card lg:!rounded-[2rem] overflow-hidden">
        
        {/* Header */}
        <header className="py-3.5 sm:py-4 lg:py-6 lg:px-8 flex items-center sticky top-[56px] sm:top-[62px] lg:static z-20 lg:border-b lg:border-slate-100/50 lg:dark:border-white/[0.06]">
          <button onClick={() => navigate(-1)} className="mr-3 p-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-xl shadow-sm border border-slate-100/80 dark:border-white/10 hover:scale-105 transition-all active:scale-95">
            <svg className="w-5 h-5 text-slate-700 dark:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-slate-100">Book Appointment</h1>
        </header>

        <div className="p-4 sm:p-5 lg:p-8 flex flex-col gap-5 sm:gap-6 lg:gap-8">
          {/* Business Info */}
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-slate-100 mb-1.5 sm:mb-2 tracking-tight">{business.name}</h2>
            <p className="text-xs sm:text-sm lg:text-base font-medium text-slate-500 dark:text-slate-400">Select your preferred service and time below.</p>
          </div>

          {/* Service Selection */}
          <div className="card p-4 sm:p-5 lg:p-6 !rounded-2xl sm:!rounded-3xl">
            <label className="block text-xs sm:text-sm lg:text-base font-bold text-slate-800 dark:text-slate-200 mb-2.5 sm:mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
              Select Service
            </label>
            <div className="relative">
              <select 
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-slate-50/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-slate-100 font-medium rounded-xl sm:rounded-2xl p-3.5 sm:p-4 text-sm lg:text-base outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 appearance-none transition-all cursor-pointer backdrop-blur-sm"
              >
                <option value="" disabled>Choose a service</option>
                {business.services.map((s, i) => (
                  <option key={i} value={s} className="font-medium">{s}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Time Selection */}
          <div className="card p-4 sm:p-5 lg:p-6 !rounded-2xl sm:!rounded-3xl">
            <label className="block text-xs sm:text-sm lg:text-base font-bold text-slate-800 dark:text-slate-200 mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></span>
              Select Time Slot
            </label>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
              {['10:00 AM', '12:00 PM', '05:00 PM'].map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 sm:py-3.5 lg:py-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm lg:text-base font-bold border-2 transition-all active:scale-95 ${
                    selectedTime === time 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-[0_4px_20px_-3px_rgba(124,58,237,0.4)]' 
                    : 'bg-white/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:border-purple-400/50 hover:text-purple-600 dark:hover:border-purple-500/50 dark:hover:text-purple-400'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block px-8 pb-8 mt-2">
          <button 
            onClick={handleConfirm}
            disabled={!selectedService || !selectedTime}
            className="btn-glow w-full py-4 text-lg tracking-wide disabled:opacity-50 disabled:!shadow-none disabled:hover:!scale-100"
          >
            Confirm Booking &gt; 
          </button>
        </div>
      </div>

      {/* Mobile Floating CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 sm:p-5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-100/50 dark:border-slate-800/50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_30px_rgba(0,0,0,0.4)] z-20 md:max-w-md md:left-1/2 md:-translate-x-1/2 lg:hidden">
        <button 
          onClick={handleConfirm}
          disabled={!selectedService || !selectedTime}
          className="btn-glow w-full py-3.5 sm:py-4 text-base sm:text-lg tracking-wide disabled:opacity-50 disabled:!shadow-none disabled:hover:!scale-100"
        >
          Confirm Booking &gt; 
        </button>
      </div>
    </div>
  );
}



