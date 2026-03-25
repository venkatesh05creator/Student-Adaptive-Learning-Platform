const promptBuilder = {
  buildQuizPrompt: ({ topic, difficulty }) => {
    return `Generate exactly 5 questions on the topic '${topic}'.
    Difficulty Level: ${difficulty.toUpperCase()}

    Requirements:
    - Mix of Multiple Choice (MCQ) and Subjective (SUBJECTIVE) questions.
    - If MCQ: provide 4 'options' and a 'correctIndex' (0-3).
    - If SUBJECTIVE: provide an 'idealAnswer' string. Leave options/correctIndex out.
    - Provide a detailed 'explanation' for all questions.

    Return EXACTLY this JSON format:
    {
      "questions": [
        {
          "type": "MCQ",
          "questionText": "...",
          "options": ["A", "B", "C", "D"],
          "correctIndex": 0,
          "explanation": "..."
        },
        {
          "type": "SUBJECTIVE",
          "questionText": "...",
          "idealAnswer": "...",
          "explanation": "..."
        }
      ]
    }`;
  },

  buildExplainPrompt: ({ topic, style }) => {
    return `Explain '${topic}' for a ${style.toUpperCase()} level student. 
    Include:
    - Core Concepts
    - Real-world Analogy
    - Practical Code Example (using <code>...</code>)
    - 3 Key Takeaways

    Return EXACTLY this JSON format: { "explanation": "...", "codeExample": "...", "takeaways": ["...", "...", "..."] }`;
  },

  buildStudyPlanPrompt: ({ subject, topics }) => {
    const topicList = topics && topics.length ? topics.map(t => typeof t === 'object' ? t.name : t).join(', ') : 'core concepts';
    return `Create a personalized 7-day study plan for '${subject}' focusing heavily on these specific topics: ${topicList}.

    Return EXACTLY this JSON format:
    {
      "subject": "${subject}",
      "days": [
        { 
          "dayNumber": 1, 
          "description": "...",
          "durationMin": 120,
          "topics": [
            { "name": "...", "difficulty": "beginner" }
          ]
        }
      ]
    }`;
  },

  buildRoadmapPrompt: ({ subject, level }) => {
    return `Create a personalized, detailed weekly learning roadmap for '${subject}'.
    Structure: exactly 4 weeks.

    For each week, include:
    - weekNumber (1 to 4)
    - title (e.g. "Week 1: Fundamentals")
    - description (Overview of the week)
    - topics: A list of 3-4 specific topics. For each topic assign difficulty: "beginner", "intermediate", or "expert".
    - resources: A list of recommended resources.
    - estimatedTime: (e.g. "10 hours")

    Return EXACTLY this JSON format:
    {
      "subject": "${subject}",
      "level": "${level}",
      "weeks": [
        {
          "weekNumber": 1,
          "title": "Week 1: Fundamentals", 
          "description": "...", 
          "topics": [
            { "name": "Topic 1", "difficulty": "beginner" },
            { "name": "Topic 2", "difficulty": "intermediate" }
          ], 
          "resources": ["Book 1", "Site 2"],
          "estimatedTime": "10 hours"
        }
      ]
    }`;
  }
};

module.exports = promptBuilder;
