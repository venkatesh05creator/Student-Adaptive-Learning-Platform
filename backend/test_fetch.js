require('dotenv').config();

async function test() {
  console.log("Starting Native Fetch Test...");
  const apiKey = process.env.LLM_API_KEY;
  const model = process.env.LLM_MODEL || 'google/gemini-2.0-flash-lite:free';
  
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:5173',
        'X-Title': 'Learning Assistant'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo', // Try a paid model if free is failing, or meta-llama
        messages: [{ role: 'user', content: 'Say hello' }]
      })
    });

    const data = await response.json();
    console.log("Full Result:", JSON.stringify(data, null, 2));
    if (data.choices) {
      console.log("✅ LIVE AI WORKING!");
    } else {
      console.log("❌ API Returned but no choices. Potential Key/Quota issue.");
    }
  } catch (err) {
    console.error("❌ Fetch Error:", err.message);
  }
}

test();
