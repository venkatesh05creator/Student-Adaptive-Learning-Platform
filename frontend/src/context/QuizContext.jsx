import React, { createContext, useState } from 'react';
import api from '../api/api';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [quizData, setQuizData] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateQuiz = async (topic, difficulty) => {
    setLoading(true);
    setQuizResult(null);
    try {
      const res = await api.post('/quiz/generate', { topic, difficulty, studentLevel: 'intermediate' });
      setQuizData(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const submitQuiz = async (quizId, answers, timeTaken) => {
    setLoading(true);
    try {
      const res = await api.post('/quiz/submit', { quizId, answers, timeTaken });
      setQuizResult(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <QuizContext.Provider value={{ quizData, setQuizData, quizResult, setQuizResult, loading, generateQuiz, submitQuiz }}>
      {children}
    </QuizContext.Provider>
  );
};
