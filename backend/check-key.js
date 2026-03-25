require('dotenv').config();
const axios = require('axios');

async function checkKey() {
  const apiKey = process.env.LLM_API_KEY;
  try {
    const response = await axios.get('https://openrouter.ai/api/v1/auth/key', {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });
    console.log("✅ Key Info:", JSON.stringify(response.data.data, null, 2));
  } catch (error) {
    console.error("❌ Error checking key:", error.message);
    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Body:", JSON.stringify(error.response.data));
    }
  }
}

checkKey();
