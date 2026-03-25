require('dotenv').config();
const axios = require('axios');

async function checkModels() {
  const apiKey = process.env.LLM_API_KEY;
  console.log("Checking models for key:", apiKey.substring(0, 15) + "...");
  
  try {
    const response = await axios.get('https://openrouter.ai/api/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });
    console.log("✅ Success! Key is valid. Number of models:", response.data.data.length);
    // Find free models
    const freeModels = response.data.data.filter(m => m.id.includes('free'));
    console.log("Free models found:", freeModels.map(m => m.id));
  } catch (error) {
    console.error("❌ Error checking models:", error.message);
    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Body:", JSON.stringify(error.response.data));
    }
  }
}

checkModels();
