# Student Adaptive Learning Platform (MemX)

MemX is a high-performance, AI-driven adaptive learning platform designed to provide personalized education through multidimensional performance analytics and a hybrid AI memory system.

## 🚀 Key Features

- **Performance Analytics Engine**: Unified dashboard visualizing accuracy, speed, and mastery trends across all subjects.
- **Smart Gap Detection**: Automatically identifies "Weak Areas" based on real performance data (not just scores) and explains the reasoning.
- **Personalized Recommendation Engine**: Suggests optimized learning paths (e.g., "Level Up" or "Revision") tailored to your progress.
- **Hybrid AI Architecture**: 
  - **Generative Intelligence**: Powered by OpenRouter (Gemini/Llama) for real-time explanations and quiz generation.
  - **Long-Term Memory**: Powered by Alpha Nimble (MemBrain) for persistent, context-aware learning history.
- **Dynamic Content Generation**: Roadmap, Quizzes, and Concept Explanations are all generated dynamically—no static placeholders.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), CSS3, Victory (Charts)
- **Backend**: Node.js, Express, MongoDB
- **AI/LLM**: OpenRouter API, Alpha Nimble Memory API
- **Deployment**: Local Environment (Production-ready design)

## 📦 Installation & Setup

### 1. Backend Configuration
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables (`.env`):
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   ALPHA_NIMBLE_API_KEY=your_key
   LLM_API_KEY=your_key
   LLM_MODEL=meta-llama/llama-3.1-8b-instruct:free
   ```
4. Start the server:
   ```bash
   node server.js
   ```

### 2. Frontend Configuration
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔐 AI Connectivity Note
The system includes a built-in SSL/TLS bypass for local development environments experiencing "schannel" or certificate verification issues. This ensures 100% connectivity to AI services regardless of host-level security policies.

---

## 📁 Project Structure

```text
├── backend/            # Express Server & AI Integration
│   ├── src/
│   │   ├── ai/         # LLM & Memory Clients
│   │   ├── controllers/# API Route Handlers
│   │   ├── models/     # MongoDB Schemas (Progress, User)
│   │   └── services/   # Business Logic (Analytics, Explain)
│   └── server.js       # Entry Point
├── frontend/           # React Dashboard & Learning UI
│   ├── src/
│   │   ├── components/ # Shared UI & Chat Widget
│   │   ├── context/    # Global Auth & Progress State
│   │   └── pages/      # Dashboard, Learn, Quiz Pages
│   └── index.html      # Entry Point
└── README.md           # Project Documentation
```

## 🗺️ Future Roadmap

- [ ] **Multi-subject Support**: Expanding from CS to Mathematics and Languages.
- [ ] **Collaborative Learning**: Real-time study groups with shared AI memory.
- [ ] **Mobile App**: Cross-platform Flutter/React Native companion.
- [ ] **Advanced Gamification**: Badge systems and global leaderboards.

---
*Developed for the Adaptive Learning Hackathon.*
