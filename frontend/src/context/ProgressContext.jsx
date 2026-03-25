import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from './AuthContext';

export const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const { token } = useContext(AuthContext);
  const [progress, setProgress] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [studyPlan, setStudyPlan] = useState(null);
  const [analytics, setAnalytics] = useState(null);

  const fetchProgress = async () => {
    if (!token) return;
    try {
      const res = await api.get('/progress');
      setProgress(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAnalytics = async () => {
    if (!token) return;
    try {
      const res = await api.get('/progress/analytics');
      setAnalytics(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRoadmap = async () => {
    if (!token) return;
    try {
      const res = await api.get('/roadmap');
      setRoadmap(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStudyPlan = async () => {
    if (!token) return;
    try {
      const res = await api.get('/studyplan');
      setStudyPlan(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const generatePlan = async () => {
    try {
      const res = await api.post('/studyplan/generate', { availableHoursPerDay: 2 });
      setStudyPlan(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateRoadmapData = async (newRoadmap) => {
    try {
      setRoadmap(newRoadmap); // Optimistic UI update
      const res = await api.put('/roadmap', newRoadmap);
      setRoadmap(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const generateRoadmapModule = async (subject, weekTitle) => {
    try {
      const res = await api.post('/roadmap/module/generate', { subject, weekTitle });
      return res.data.data;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const updateStudyPlanData = async (newPlan) => {
    try {
      setStudyPlan(newPlan);
      const res = await api.put(`/studyplan/${newPlan._id}`, newPlan);
      setStudyPlan(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProgress();
      fetchRoadmap();
      fetchStudyPlan();
      fetchAnalytics();
    }
  }, [token]);

  return (
    <ProgressContext.Provider value={{ progress, roadmap, studyPlan, analytics, fetchProgress, fetchRoadmap, fetchStudyPlan, fetchAnalytics, generatePlan, updateRoadmapData, generateRoadmapModule, updateStudyPlanData }}>
      {children}
    </ProgressContext.Provider>
  );
};
