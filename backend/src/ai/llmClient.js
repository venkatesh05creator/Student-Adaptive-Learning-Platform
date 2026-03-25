process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'; // Global bypass for dev environments with SSL issues

class LLMClient {
  constructor() {
    this.apiKey = process.env.LLM_API_KEY;
    this.baseURL = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';
    this.model = process.env.LLM_MODEL || 'meta-llama/llama-3.1-8b-instruct:free';
    
    if (this.apiKey) {
      console.log(`[LLM Client] ✅ OpenRouter API Key detected. Using Native Fetch.`);
    } else {
      console.log(`[LLM Client] ⚠️ No API Key found. Fallback mode active.`);
    }
  }

  async generateText(prompt, options = {}) {
    if (!this.apiKey) return null;

    try {
      console.log(`[LLM Client] Generating with model: ${this.model}...`);
      
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey.trim()}`,
          'HTTP-Referer': 'http://localhost:5173',
          'X-Title': 'Learning Assistant',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            { role: 'system', content: options.systemPrompt || 'You are a helpful learning assistant.' },
            { role: 'user', content: prompt }
          ],
          temperature: options.temperature || 0.7,
          max_tokens: options.maxTokens || 2000
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(`[LLM Client] API Error (${response.status}):`, JSON.stringify(errorData));
        return null;
      }

      const data = await response.json();
      console.log(`[LLM Client] Success: Received response from ${this.model}`);
      return data.choices[0].message.content;
    } catch (error) {
      console.error(`[LLM Client] Network Error: ${error.message}`);
      return null;
    }
  }

  async generateJSON(prompt, systemPrompt) {
    const text = await this.generateText(prompt, { 
      systemPrompt: systemPrompt + " IMPORTANT: You MUST return a valid JSON object only. No markdown formatting.",
      jsonMode: true,
      temperature: 0.3 
    });
    
    if (!text) return null;

    try {
      // Clean possible markdown backticks
      const cleanJson = text.replace(/```json\n?|```/g, '').trim();
      return JSON.parse(cleanJson);
    } catch (e) {
      console.error(`[LLM Client] JSON Parse Error:`, e.message);
      return null;
    }
  }
}

module.exports = new LLMClient();
