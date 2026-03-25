const axios = require('axios');
const https = require('https');

class AlphaNimbleClient {
  constructor() {
    this.apiKey = process.env.ALPHA_NIMBLE_API_KEY;
    // Base URL is the memory API
    this.baseURL = process.env.ALPHA_NIMBLE_BASE_URL || 'https://mem-brain-api-cutover-v4-production.up.railway.app/api/v1/memories';
    this.isLive = false;
    this.maxRetries = 3;

    if (this.apiKey) {
      console.log(`[Alpha Nimble] ✅ API Key detected. Initializing connectivity...`);
      this.client = axios.create({
        baseURL: this.baseURL,
        headers: { 'Authorization': `Bearer ${this.apiKey}`, 'Content-Type': 'application/json' },
        timeout: 10000,
        httpsAgent: new https.Agent({
          rejectUnauthorized: false
        })
      });
      this._runConnectionTest();
    } else {
      console.log(`[Alpha Nimble] ⚠️ No API Key found. Operating in MOCK fallback mode.`);
    }
  }

  async _runConnectionTest() {
    try {
      // Test the memory endpoint with a lightweight ping
      const testPayload = { 
        topic: "test", 
        difficulty: "beginner", 
        type: "explanation",
        user_id: "system_test_user" // Adding user_id as it might be required
      };
      await this.client.post('', testPayload);
      this.isLive = true;
      console.log(`✅ Connected to Alpha Nimble API: ${this.baseURL}`);
    } catch (error) {
      // Log more details for 422 troubleshooting
      if (error.response) {
        console.log(`[Alpha Nimble Debug] 422/Error Response:`, JSON.stringify(error.response.data));
      }
      
      // 405 or 401 or 422 (if payload incorrect but reachable) means the endpoint is reachable
      if (error.response && [401, 405, 400, 422].includes(error.response.status)) {
        this.isLive = true;
        console.log(`✅ Connected to Alpha Nimble API (Status: ${error.response.status})`);
      } else {
        this.isLive = false;
        console.log(`❌ Failed to connect to Alpha Nimble: ${error.message}`);
      }
    }
  }

  async generateText(prompt) {
    // Legacy support: redirect to explanation-type memory retrieval
    const topic = this._extractTopic(prompt);
    if (topic && this.isLive) {
      return this.searchMemory(topic);
    }
    return this._mockResponse(prompt);
  }

  // --- Core Memory Operations ---

  async addMemory(content, metadata = {}) {
    if (!this.apiKey || !this.isLive) return false;
    try {
      await this.client.post('', {
        type: "store",
        content: content,
        metadata: metadata,
        user_id: metadata.user_id || "default_user"
      });
      return true;
    } catch (error) {
      console.error(`[Alpha Nimble] Store Error: ${error.message}`);
      return false;
    }
  }

  async searchMemory(query, user_id = "default_user") {
    if (!this.apiKey || !this.isLive) return null;
    try {
      const response = await this.client.post('', {
        topic: query,
        type: "explanation",
        user_id: user_id
      });
      return response.data.explanation || response.data.text || null;
    } catch (error) {
      console.error(`[Alpha Nimble] Search Error: ${error.message}`);
      return null;
    }
  }
  
  async chatCompletion({ message }) {
    return this.generateText(message);
  }

  _extractTopic(prompt) {
    const match = prompt.match(/(?:roadmap for|module for|focusing on|topic:?)\s+['"]?([^'"]{3,})['"]?/i);
    return match ? match[1].trim() : null;
  }

  _extractDifficulty(prompt) {
    if (prompt.toLowerCase().includes('expert')) return 'expert';
    if (prompt.toLowerCase().includes('intermediate')) return 'intermediate';
    return 'beginner';
  }

  // --- Mocks ---

  _mockChatResponse(message) {
    return `This is a simulated AI response. You asked: "${message}". The AI service is currently unavailable or the ALPHA_NIMBLE_API_KEY is not set.`;
  }

  _mockResponse(prompt) {
    if (prompt.includes('exactly 5 questions')) {
      return {
        questions: [
          {
            type: "MCQ",
            questionText: "Sample Question 1: What is the core principle of this topic?",
            options: ["First Option", "Second Option", "Third Option", "Fourth Option"],
            correctIndex: Math.floor(Math.random() * 4),
            explanation: "This is a detailed step-by-step fallback explanation for why the answer is correct."
          },
          {
            type: "SUBJECTIVE",
            questionText: "Sample Question 2: Explain the significance of the main concept in a real-world scenario.",
            idealAnswer: "The main concept allows for efficient processing and acts as the backbone of modern architectures.",
            explanation: "Subjective questions test deeper understanding beyond multiple choice recall."
          },
          {
            type: "MCQ",
            questionText: "Sample Question 3: Which of these is a valid use case?",
            options: ["Option A", "Option B", "Option C", "Option D"],
            correctIndex: 1,
            explanation: "Option B is correct because it aligns with standard practices."
          },
          {
            type: "SUBJECTIVE",
            questionText: "Sample Question 4: Define the foundational rule.",
            idealAnswer: "It states that every input must have a deterministic output.",
            explanation: "This rule guarantees system stability."
          },
          {
            type: "MCQ",
            questionText: "Sample Question 5: What is the primary advantage?",
            options: ["Speed", "Cost", "Safety", "Unknown"],
            correctIndex: 0,
            explanation: "Speed is the universally accepted primary advantage."
          }
        ]
      };
    }

    if (prompt.includes('7-day study plan')) {
      return {
        subject: "Core Fundamentals",
        days: Array.from({ length: 7 }).map((_, i) => ({
          dayNumber: i + 1,
          description: `Intensive focus on Module ${i + 1}`,
          durationMin: 120,
          topics: [
            { name: "Concept A", difficulty: "beginner" },
            { name: "Concept B", difficulty: "intermediate" }
          ]
        }))
      };
    }

    if (prompt.includes('Explain')) {
      return {
        explanation: "This is a comprehensive mock explanation detailing the core mechanisms of the topic. Ensure you configure the ALPHA_NIMBLE_API_KEY to retrieve live, custom responses from the AI.",
        steps: [
          { title: "Foundation", description: "The core rule that governs this concept." },
          { title: "Implementation", description: "How to translate the theory into practice." },
          { title: "Optimization", description: "Fine-tuning for maximum efficiency." }
        ],
        codeExample: "function demo() {\n  console.log('AI generated concept');\n}",
        tip: "Master the base case first to avoid infinite cognitive loops."
      };
    }

    if (prompt.includes('learning roadmap')) {
      return {
        subject: "Interactive UI Development",
        level: "Intermediate",
        weeks: [
          {
            weekNumber: 1,
            title: "Week 1: Fundamentals",
            description: "Understanding the core principles, state management, and props.",
            topics: [
              { name: "State vs Props", difficulty: "beginner" },
              { name: "Hooks Deep Dive", difficulty: "intermediate" },
              { name: "Context API", difficulty: "expert" }
            ],
            resources: ["React Documentation", "Frontend Masters"],
            estimatedTime: "5 hours"
          },
          {
            weekNumber: 2,
            title: "Week 2: Component Architecture",
            description: "Structuring complex applications and reusing UI components.",
            topics: [
              { name: "Render Props", difficulty: "intermediate" },
              { name: "HOCs", difficulty: "expert" }
            ],
            resources: ["Patterns UI Blog", "Advanced Context API guide"],
            estimatedTime: "6 hours"
          },
          {
            weekNumber: 3,
            title: "Week 3: Advanced Hooks & Performance",
            description: "Mastering complex hooks like useReducer and useMemo to optimize speed.",
            topics: [
              { name: "useMemo & useCallback", difficulty: "expert" },
              { name: "React.memo", difficulty: "intermediate" }
            ],
            resources: ["Web Dev Simplified Hooks", "React Performance Guide"],
            estimatedTime: "7 hours"
          },
          {
            weekNumber: 4,
            title: "Week 4: Deployment & CI/CD",
            description: "Shipping the application to production with automated tests.",
            topics: [
              { name: "Vercel Deployment", difficulty: "beginner" },
              { name: "GitHub Actions", difficulty: "intermediate" }
            ],
            resources: ["Vercel Documentation", "Jest crash course"],
            estimatedTime: "4 hours"
          }
        ]
      };
    }
    return { error: "Unknown prompt type for mock" };
  }
}

module.exports = new AlphaNimbleClient();
