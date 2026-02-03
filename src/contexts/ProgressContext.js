import React, { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
};

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('ai-foundry-progress');
    return saved ? JSON.parse(saved) : {
      completedModules: [],
      quizScores: {},
      lastAccessed: null,
      totalTime: 0,
    };
  });

  useEffect(() => {
    localStorage.setItem('ai-foundry-progress', JSON.stringify(progress));
  }, [progress]);

  const markModuleComplete = (moduleId) => {
    setProgress(prev => ({
      ...prev,
      completedModules: [...new Set([...prev.completedModules, moduleId])],
      lastAccessed: new Date().toISOString(),
    }));
  };

  const updateQuizScore = (quizId, score) => {
    setProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [quizId]: score },
    }));
  };

  const addTime = (minutes) => {
    setProgress(prev => ({
      ...prev,
      totalTime: prev.totalTime + minutes,
    }));
  };

  const isModuleComplete = (moduleId) => {
    return progress.completedModules.includes(moduleId);
  };

  const getProgressPercentage = () => {
    const totalModules = 7; // Update based on actual module count
    return Math.round((progress.completedModules.length / totalModules) * 100);
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      markModuleComplete,
      updateQuizScore,
      addTime,
      isModuleComplete,
      getProgressPercentage,
    }}>
      {children}
    </ProgressContext.Provider>
  );
};
