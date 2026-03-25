process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
require('dotenv').config();
const llmClient = require('./src/ai/llmClient');

async function test() {
  console.log("Starting AI Connectivity Test...");
  const apiKey = process.env.LLM_API_KEY;
  console.log("API Key Prefix:", apiKey ? apiKey.substring(0, 10) + "..." : "MISSING");
  console.log("Base URL:", process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1');
  console.log("Model:", process.env.LLM_MODEL || 'google/gemini-2.0-flash-lite:free');
  
  try {
    const result = await llmClient.generateText("Hello, please respond with 'AI IS WORKING'");
    if (result) {
      console.log("✅ Success! Response:", result);
    } else {
      console.log("❌ Failed to get response (Returned Null). check for console.errors above.");
    }
  } catch (err) {
    console.error("❌ CRITICAL ERROR in test script:", err.message);
    if (err.response) console.error("Response Data:", JSON.stringify(err.response.data));
    else console.error("Error Object:", err);
  }
  process.exit(0);
}

test();
