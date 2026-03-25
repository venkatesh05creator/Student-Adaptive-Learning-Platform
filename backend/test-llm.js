require('dotenv').config();
const llmClient = require('./src/ai/llmClient');

async function testLLM() {
  console.log("--- Testing OpenRouter LLM ---");
  const prompt = "Generate a 2-week roadmap for 'React Basics' at a 'beginner' level.";
  const systemPrompt = "You are a learning path generator. Return a JSON object with a 'weeks' array.";
  
  const result = await llmClient.generateJSON(prompt, systemPrompt);
  console.log("Result:", JSON.stringify(result, null, 2));

  if (result && result.weeks) {
    console.log("✅ Success: Roadmap generated with", result.weeks.length, "weeks.");
  } else {
    console.log("❌ Failure: Roadmap generation failed or returned invalid JSON.");
  }
}

testLLM();
