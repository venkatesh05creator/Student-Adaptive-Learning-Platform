import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from './AuthContext';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const { token } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      api.get('/chat/history').then(res => setMessages(res.data.data.messages || []));
    } else {
      setMessages([]);
    }
  }, [token]);

  const sendMessage = async (text) => {
    // Optimistic UI update
    const newMessage = { role: 'user', content: text, timestamp: new Date() };
    setMessages(prev => [...prev, newMessage]);
    setLoading(true);

    try {
      const res = await api.post('/chat/message', { message: text });
      setMessages(res.data.data.updatedHistory);
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = async () => {
    await api.delete('/chat/clear');
    setMessages([]);
  };

  return (
    <ChatContext.Provider value={{ messages, loading, sendMessage, clearChat }}>
      {children}
    </ChatContext.Provider>
  );
};
