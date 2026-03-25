require('dotenv').config();
const axios = require('axios');

async function testMemBrain() {
  const apiKey = process.env.ALPHA_NIMBLE_API_KEY;
  const baseURL = process.env.ALPHA_NIMBLE_BASE_URL || 'https://mem-brain-api-cutover-v4-production.up.railway.app/api/v1/memories';
  
  console.log("--- Testing MemBrain with different types ---");
  
  const types = ["roadmap", "quiz", "explanation"];
  
  for (const type of types) {
    console.log(`\nTesting type: ${type}`);
    try {
      const response = await axios.post(baseURL, {
        topic: "React Hooks",
        difficulty: "beginner",
        type: type,
        user_id: "test_user"
      }, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      });
      console.log(`✅ Success for ${type}!`);
      console.log("Response Preview:", JSON.stringify(response.data).substring(0, 100) + "...");
    } catch (error) {
      console.error(`❌ Failure for ${type}:`, error.message);
    }
  }
}

testMemBrain();
