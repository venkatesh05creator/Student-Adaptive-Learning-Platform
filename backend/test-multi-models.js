require('dotenv').config();
const axios = require('axios');

async function testModels() {
  const apiKey = process.env.LLM_API_KEY;
  const models = [
    "google/gemini-2.0-flash-lite:free",
    "meta-llama/llama-3.1-8b-instruct:free",
    "mistralai/mistral-7b-instruct:free",
    "openai/gpt-3.5-turbo"
  ];
  
  for (const model of models) {
    console.log(`\nTesting model: ${model}`);
    try {
      const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
        model: model,
        messages: [{ role: "user", content: "Hi" }]
      }, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Test'
        }
      });
      console.log(`✅ Success for ${model}!`);
      console.log("Response:", response.data.choices[0].message.content);
    } catch (error) {
      console.error(`❌ Failure for ${model}:`, error.message);
      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Body:", JSON.stringify(error.response.data));
      }
    }
  }
}

testModels();
