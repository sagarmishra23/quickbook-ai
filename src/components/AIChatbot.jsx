import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { askGemini } from '../lib/gemini';
import { businesses } from '../data/mockData';

const SLOTS = ['10:00 AM', '12:00 PM', '05:00 PM'];

const quickSuggestions = [
  { label: 'Haircut', query: 'book a haircut tomorrow' },
  { label: 'AC repair', query: 'repair my AC' },
  { label: 'Dinner', query: 'book dinner for tonight' },
  { label: 'Trip help', query: 'plan a 2 day trip to Jaipur' },
];

const normalize = (value) =>
  value.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const getIntent = (query) => {
  if (/\b(book|appointment|appoint|schedule|reserve|slot|reservation|table)\b/i.test(query)) return 'booking';
  if (/\b(repair|fix|ac|fridge|plumber|pipe|leak|mobile|phone|laptop|screen)\b/i.test(query)) return 'service';
  if (/\b(hair|haircut|salon|beauty|spa|facial|makeup|beard|trim)\b/i.test(query)) return 'service';
  if (/\b(food|restaurant|cafe|burger|dinner|lunch|delivery|takeaway)\b/i.test(query)) return 'service';
  if (/\b(trip|travel|vacation|holiday|itinerary|tour|visit|sightseeing|hotel|stay|transport|photo)\b/i.test(query)) return 'travel';
  return 'general';
};

const getCategory = (query) => {
  if (/\b(hair|haircut|salon|beauty|spa|facial|makeup|beard|trim)\b/i.test(query)) return 'salon';
  if (/\b(repair|fix|ac|fridge|plumber|pipe|leak|mobile|phone|laptop|screen)\b/i.test(query)) return 'repair';
  if (/\b(food|restaurant|cafe|burger|dinner|lunch|delivery|takeaway|table)\b/i.test(query)) return 'food';
  return null;
};

const scoreBusiness = (business, query) => {
  const category = getCategory(query);
  const normalizedQuery = normalize(query);
  const haystack = normalize([business.name, business.description, business.categoryId, ...business.services].join(' '));

  let score = business.rating;
  if (category && business.categoryId === category) score += 20;

  normalizedQuery.split(' ').forEach((word) => {
    if (word.length > 2 && haystack.includes(word)) score += 3;
  });

  return score;
};

const findBestBusiness = (query) =>
  businesses
    .map((business) => ({ business, score: scoreBusiness(business, query) }))
    .sort((a, b) => b.score - a.score)[0]?.business || businesses[0];

const pickService = (business, query) => {
  const normalizedQuery = normalize(query);
  return business.services.find((service) =>
    normalize(service).split(' ').some((word) => word.length > 2 && normalizedQuery.includes(word))
  ) || business.services[0];
};

const buildRecommendation = (query) => {
  const business = findBestBusiness(query);
  return {
    business,
    service: pickService(business, query),
    time: SLOTS[0],
    slots: SLOTS,
  };
};

const serviceResponse = (rec) => [
  `Best match: ${rec.business.name}`,
  `Service: ${rec.service}`,
  `Rating: ${rec.business.rating}/5`,
  '',
  'Available slots:',
  rec.slots.map((slot) => `- ${slot}`).join('\n'),
  '',
  'Tap a slot or type "book it".',
].join('\n');

const fallbackTravelResponse = (query) => [
  'Here are the best options based on your request',
  '',
  `Plan: ${query}`,
  '- Pick a central stay area to reduce travel time.',
  '- Keep one main sightseeing block per day.',
  '- Use local cab/auto for short movement.',
  '- Save sunrise or sunset for photos.',
  '',
  'Tell me days, budget, and travel date for a tighter plan.',
].join('\n');

const busyFallbackResponse = (query) => [
  'AI is busy, showing best available options',
  '',
  `Request: ${query}`,
  '- I can still match services and show booking slots.',
  '- For travel, share city, days, and budget.',
  '- For booking, say the service you need.',
].join('\n');

function RecommendationCard({ recommendation, selectedSlot, onSelectSlot, onBook }) {
  if (!recommendation) return null;

  return (
    <div className="mt-3 rounded-2xl border border-purple-400/20 bg-purple-500/10 p-3">
      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-purple-700 dark:text-purple-200">Best match for you</p>
      <h3 className="mt-1 text-sm font-black text-slate-950 dark:text-white">{recommendation.business.name}</h3>
      <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
        {recommendation.service} · {recommendation.business.rating}/5
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {recommendation.slots.map((slot) => (
          <button
            key={slot}
            onClick={() => onSelectSlot(slot)}
            className={`rounded-xl border px-2 py-2 text-[11px] font-black transition active:scale-95 ${
              selectedSlot === slot
                ? 'border-transparent bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'border-slate-300/70 text-slate-700 hover:bg-white dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/10'
            }`}
          >
            {slot}
          </button>
        ))}
      </div>
      <button onClick={onBook} className="mt-3 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-2.5 text-xs font-black text-white shadow-lg transition hover:scale-[1.01] active:scale-[0.98]">
        Book Instantly
      </button>
    </div>
  );
}

function BookingReceipt({ receipt }) {
  if (!receipt) return null;

  return (
    <div className="mt-3 rounded-2xl border border-green-400/30 bg-green-500/10 p-3">
      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-green-700 dark:text-green-300">Booking confirmed</p>
      <h3 className="mt-1 text-sm font-black text-slate-950 dark:text-white">Your slot is reserved.</h3>
      <div className="mt-3 space-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <p>Business: {receipt.business.name}</p>
        <p>Service: {receipt.service}</p>
        <p>Time: {receipt.time}</p>
      </div>
    </div>
  );
}

function RichAICard({ data }) {
  if (!data || !data.title) return null;
  // Use pollinations.ai for fast, free, no-key dynamic image generation based on keywords
  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(data.imageKeyword || data.title)}?width=400&height=300&nologo=true`;
  
  return (
    <div className="mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-sm animate-pop-in">
      <div className="relative h-[140px] w-full bg-slate-200 dark:bg-slate-800">
        <img src={imageUrl} alt={data.title} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute top-2 right-2 rounded-lg bg-black/70 px-2 py-1 backdrop-blur-md">
          <span className="text-[11px] font-black text-amber-400">{data.rating} ★</span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-black text-slate-950 dark:text-white leading-tight">{data.title}</h3>
        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{data.description}</p>
        
        {data.reviewSnippet && (
          <div className="mt-2.5 rounded-xl bg-slate-50 dark:bg-white/5 p-2 border border-slate-100 dark:border-white/5 relative">
            <span className="absolute -top-2 -left-1 text-2xl text-slate-300 dark:text-slate-600">"</span>
            <p className="text-[11px] italic text-slate-500 dark:text-slate-400 line-clamp-2 relative z-10 pl-2">
              {data.reviewSnippet}
            </p>
          </div>
        )}
        
        <button className="mt-3 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:scale-[1.02] active:scale-[0.98]">
          Explore Details
        </button>
      </div>
    </div>
  );
}

export default function AIChatbot() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Tell me what you need. I will find the best option, show slots, and help you book fast.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(SLOTS[0]);
  const [receipt, setReceipt] = useState(null);
  const requestIdRef = useRef(0);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, recommendation, receipt]);

  const highlightBusiness = (business) => {
    navigate(`/category/${business.categoryId}?recommend=${business.id}`);
  };

  const addAssistantMessage = (text) => {
    setMessages((prev) => [...prev, { role: 'assistant', text }]);
  };

  const replaceMessage = (id, text) => {
    setMessages((prev) => prev.map((message) => (message.id === id ? { role: 'assistant', text } : message)));
  };

  const confirmBooking = () => {
    if (!recommendation) return;
    const nextReceipt = {
      business: recommendation.business,
      service: recommendation.service,
      time: selectedSlot,
    };

    setReceipt(nextReceipt);
    setRecommendation(null);
    setLoading(false);
    addAssistantMessage(`Booking confirmed. Your ${nextReceipt.service} slot at ${nextReceipt.business.name} is reserved for ${nextReceipt.time}.`);
  };

  const handleServiceRequest = (query) => {
    const currentRequest = requestIdRef.current + 1;
    requestIdRef.current = currentRequest;
    const loadingId = `loading-${currentRequest}`;

    setLoading(true);
    setMessages((prev) => [...prev, { id: loadingId, role: 'assistant', text: '✨ Finding best options for you...' }]);

    const rec = buildRecommendation(query);
    window.setTimeout(() => {
      if (requestIdRef.current !== currentRequest) return;
      setRecommendation(rec);
      setSelectedSlot(rec.time);
      setReceipt(null);
      highlightBusiness(rec.business);
      replaceMessage(loadingId, serviceResponse(rec));
      setLoading(false);
    }, 300);
  };

  const handleTravelOrGeneral = async (query) => {
    const currentRequest = requestIdRef.current + 1;
    requestIdRef.current = currentRequest;
    const loadingId = `loading-${currentRequest}`;

    setLoading(true);
    setMessages((prev) => [...prev, { id: loadingId, role: 'assistant', text: '✨ Finding best options for you...' }]);

    const fallbackTimer = setTimeout(() => {
      if (requestIdRef.current === currentRequest) {
        replaceMessage(loadingId, fallbackTravelResponse(query));
      }
    }, 8000); // Increased from 3s to 8s

    await new Promise((resolve) => setTimeout(resolve, 300));

    const systemPrompt = [
      'You are an AI booking and travel assistant.',
      'Rules:',
      '- If the user asks for a recommendation (e.g. hotel, service, trip, restaurant, place), YOU MUST output ONLY a valid JSON object.',
      '- JSON Schema: {"type": "recommendation", "title": "Place Name", "description": "Short engaging description", "imageKeyword": "highly descriptive visual search keywords for photography, e.g. luxury hotel interior Goa", "rating": 4.8, "reviewSnippet": "Amazing place!"}',
      '- For conversational or non-recommendation queries, reply normally with short actionable bullet points (max 4).',
      '- Do not mix JSON and text. Either return purely JSON or purely text.'
    ].join('\n');

    const reply = await askGemini(
      query,
      systemPrompt,
      1, // Added 1 retry just in case of transient network failure
      busyFallbackResponse(query),
      { timeoutMs: 8000, maxOutputTokens: 800 } // Increased token limit to allow full JSON
    );

    clearTimeout(fallbackTimer);
    if (requestIdRef.current === currentRequest) {
      replaceMessage(loadingId, reply);
      setLoading(false);
    }
  };

  const handleSend = async (overrideInput) => {
    const text = (overrideInput || input).trim();
    if (!text) return;

    const sanitizedInput = text.replace(/[<>]/g, '');
    setMessages((prev) => [...prev, { role: 'user', text: sanitizedInput }]);
    setInput('');

    if (recommendation && /\b(book|confirm|yes|ok|okay|reserve|done|it)\b/i.test(sanitizedInput)) {
      confirmBooking();
      return;
    }

    const intent = getIntent(sanitizedInput);
    if (intent === 'booking' || intent === 'service') {
      handleServiceRequest(sanitizedInput);
      return;
    }

    await handleTravelOrGeneral(sanitizedInput);
  };

  useEffect(() => {
    const handleOpenChat = (event) => {
      setIsOpen(true);
      const query = event.detail?.query;
      if (query && event.detail?.mode !== 'preview') {
        setTimeout(() => handleSend(query), 80);
      }
    };

    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => window.removeEventListener('open-ai-chat', handleOpenChat);
  }, [recommendation, selectedSlot]);

  return (
    <>
      {/* Backdrop overlay for clicking outside to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm transition-opacity animate-fade-in"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
        {isOpen ? (
        <div className="glass-card !rounded-2xl sm:!rounded-3xl w-[calc(100vw-2rem)] max-w-[390px] h-[min(78vh,620px)] sm:w-[390px] sm:h-[620px] flex flex-col overflow-hidden animate-pop-in origin-bottom-right">
          <div className="bg-slate-950 text-white p-4 flex justify-between items-center flex-shrink-0 border-b border-white/10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-cyan-300">Fast AI booking</p>
              <div className="font-black text-sm sm:text-base tracking-tight">QuickBook Assistant</div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-black text-slate-950 shadow-lg transition hover:scale-105 active:scale-95"
            >
              <span>Close</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 p-3 sm:p-4 overflow-y-auto flex flex-col gap-2.5 sm:gap-3 bg-slate-50/70 dark:bg-slate-950/40">
            {messages.map((message, index) => {
              let parsedData = null;
              // Clean up markdown code blocks if present
              let cleanText = message.text.trim();
              if (cleanText.startsWith('```json')) {
                cleanText = cleanText.replace(/^```json/, '').replace(/```$/, '').trim();
              } else if (cleanText.startsWith('```')) {
                cleanText = cleanText.replace(/^```/, '').replace(/```$/, '').trim();
              }

              // Detect JSON response
              if (message.role === 'assistant' && cleanText.startsWith('{')) {
                try {
                  parsedData = JSON.parse(cleanText);
                } catch(e) {}
              }

              return (
                <div key={message.id || index} className={`flex flex-col w-full ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                  {!parsedData && (
                    <div className={`max-w-[88%] p-3 rounded-2xl text-[13px] sm:text-sm font-medium shadow-sm leading-relaxed whitespace-pre-wrap ${
                      message.role === 'user'
                        ? 'bg-slate-950 text-white rounded-br-md dark:bg-white dark:text-slate-950'
                        : 'bg-white/95 dark:bg-white/10 border border-slate-100/80 dark:border-white/10 text-slate-800 dark:text-slate-100 rounded-bl-md'
                    }`}>
                      {message.text}
                    </div>
                  )}
                  {parsedData && parsedData.type === 'recommendation' && (
                    <div className="w-[90%] max-w-[320px]">
                      <RichAICard data={parsedData} />
                    </div>
                  )}
                </div>
              );
            })}

            {recommendation && (
              <RecommendationCard
                recommendation={recommendation}
                selectedSlot={selectedSlot}
                onSelectSlot={setSelectedSlot}
                onBook={confirmBooking}
              />
            )}
            {receipt && <BookingReceipt receipt={receipt} />}

            {messages.length <= 2 && !loading && (
              <div className="mt-1">
                <p className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mb-2">Try these</p>
                <div className="flex flex-wrap gap-1.5">
                  {quickSuggestions.map((suggestion) => (
                    <button
                      key={suggestion.label}
                      onClick={() => handleSend(suggestion.query)}
                      className="text-[10px] sm:text-[11px] bg-white/90 dark:bg-white/10 text-slate-600 dark:text-slate-300 px-2.5 py-1.5 rounded-xl hover:bg-cyan-50 dark:hover:bg-cyan-500/20 hover:text-cyan-700 dark:hover:text-cyan-200 transition-all duration-200 font-bold border border-slate-100/80 dark:border-white/10"
                    >
                      {suggestion.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-slate-100/50 dark:border-white/[0.06] bg-white/80 dark:bg-slate-950/80 flex gap-2 flex-shrink-0 backdrop-blur-sm">
            <input
              type="text"
              maxLength={220}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && handleSend()}
              placeholder={recommendation ? 'Type book it, or choose a slot...' : 'Tell me what you need...'}
              className="min-w-0 flex-1 bg-slate-100/80 dark:bg-white/5 rounded-xl px-4 py-3 text-[13px] sm:text-sm font-medium text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-100/80 dark:border-white/10"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading}
              className="btn-premium px-4 py-3 !rounded-xl disabled:opacity-50 flex items-center justify-center flex-shrink-0"
            >
              Send
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 sm:w-16 sm:h-16 bg-slate-950 dark:bg-white text-white dark:text-slate-950 rounded-full shadow-[0_14px_45px_-12px_rgba(14,165,233,0.7)] flex items-center justify-center hover:-translate-y-1 active:scale-90 transition-all animate-pop-in relative border border-cyan-400/30"
          title="Open AI assistant"
        >
          <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M8 10h8M8 14h5M21 12c0 4.4-4 8-9 8a9.8 9.8 0 01-4-.8L3 20l1.3-4A7.4 7.4 0 013 12c0-4.4 4-8 9-8s9 3.6 9 8z" />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-cyan-400 rounded-full border-2 border-white dark:border-slate-900 animate-pulse" />
        </button>
      )}
      </div>
    </>
  );
}
