// Simple Gemini API helper with fast timeout and safe fallback for demos.
export async function askGemini(
  prompt,
  systemInstruction = "",
  retries = 1,
  customFallback = "",
  options = {}
) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const timeoutMs = options.timeoutMs || 3000;
  const maxOutputTokens = options.maxOutputTokens || 180;
  
  const fallbackResponse = customFallback || (prompt.includes("Summarize") 
    ? "Based on the reviews: \n**Pros**: Great service, professional staff.\n**Cons**: Can be slightly expensive at times.\n**Summary**: Highly recommended for quality work if you don't mind the price."
    : "AI is busy, showing best available options.");

  if (!apiKey) {
    return fallbackResponse;
  }

  try {
    // Using the fastest available flash model
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`;
    
    const contents = [];
    if (systemInstruction) {
      contents.push({
        role: "user",
        parts: [{ text: `System Instruction: ${systemInstruction}\n\nUser: ${prompt}` }]
      });
    } else {
      contents.push({
        role: "user",
        parts: [{ text: prompt }]
      });
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        generationConfig: {
          maxOutputTokens,
          temperature: 0.35,
        },
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    
    const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!result) {
      return fallbackResponse; // Fix 2: Add fallback
    }

    return result;

  } catch (error) {
    // Fix 1: Retry logic
    if (retries > 0 && error.name !== 'AbortError') {
      return askGemini(prompt, systemInstruction, retries - 1, customFallback, options);
    }
    
    // Graceful failure
    if (error.name === 'AbortError') {
      return fallbackResponse;
    }
    
    return fallbackResponse;
  }
}
