import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Play, Lightbulb, Target } from 'lucide-react';
import { MODULES } from '../utils/constants';
import { MODULE_CONTENT } from '../utils/moduleContent';
import { useProgress } from '../contexts/ProgressContext';

const ModuleDetail = () => {
  const { id } = useParams();
  const { markModuleComplete, isModuleComplete } = useProgress();
  const module = MODULES.find(m => m.id === id);
  const [completedLessons, setCompletedLessons] = useState(new Set());

  if (!module) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Module Not Found</h1>
        <Link to="/modules" className="text-primary-600 hover:underline">
          Back to Modules
        </Link>
      </div>
    );
  }

  const completed = isModuleComplete(module.id);
  const moduleData = MODULE_CONTENT[id];
  const lessons = moduleData?.lessons || [];

  const toggleLessonComplete = (lessonId) => {
    setCompletedLessons(prev => {
      const newSet = new Set(prev);
      if (newSet.has(lessonId)) {
        newSet.delete(lessonId);
      } else {
        newSet.add(lessonId);
      }
      return newSet;
    });
  };

  const progressPercentage = lessons.length > 0 
    ? Math.round((completedLessons.size / lessons.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/modules"
            className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Modules</span>
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-5xl">{module.icon}</span>
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                    {module.title}
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                    {module.description}
                  </p>
                  {module.scenario && (
                    <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-blue-900 dark:text-blue-300 mb-1">Real Scenario</p>
                          <p className="text-sm text-blue-800 dark:text-blue-400">{module.scenario}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {moduleData?.overview && (
                    <div className="mt-4 p-4 bg-gray-50 dark:bg-dark-surface rounded-lg">
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {moduleData.overview}
                      </p>
                    </div>
                  )}
                  {moduleData?.realWorldExample && (
                    <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Target className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-green-900 dark:text-green-300 mb-1">Real-World Example</p>
                          <p className="text-sm text-green-800 dark:text-green-400">{moduleData.realWorldExample}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-500">
                <span>{module.duration}</span>
                <span>•</span>
                <span>{module.lessons} lessons</span>
              </div>
            </div>

            {completed && (
              <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Completed</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Progress
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-500">
              {completedLessons.size} / {lessons.length} lessons
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary-600 to-accent-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Lessons */}
        <div className="space-y-6">
          {lessons.map((lesson, idx) => {
            const isCompleted = completedLessons.has(lesson.id);
            return (
              <div
                key={lesson.id}
                className={`bg-white dark:bg-dark-card rounded-xl border ${
                  isCompleted 
                    ? 'border-green-500 dark:border-green-500' 
                    : 'border-gray-200 dark:border-dark-border'
                } p-6 hover:shadow-lg transition-all`}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => toggleLessonComplete(lesson.id)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                        isCompleted
                          ? 'bg-green-100 dark:bg-green-900/30'
                          : 'bg-primary-100 dark:bg-primary-900/30 hover:bg-primary-200 dark:hover:bg-primary-900/50'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                      ) : (
                        <span className="text-primary-600 dark:text-primary-400 font-semibold">
                          {idx + 1}
                        </span>
                      )}
                    </button>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {lesson.title}
                      </h3>
                      <span className="text-xs px-3 py-1 bg-gray-100 dark:bg-dark-surface text-gray-600 dark:text-gray-400 rounded-full capitalize">
                        {lesson.type}
                      </span>
                    </div>
                    <div className="text-gray-600 dark:text-gray-400">
                      {typeof lesson.content === 'string' ? (
                        <p className="leading-relaxed">{lesson.content}</p>
                      ) : (
                        <div>{lesson.content}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => markModuleComplete(module.id)}
            disabled={completed}
            className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 ${
              completed
                ? 'bg-gray-200 dark:bg-dark-border text-gray-500 dark:text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:shadow-xl transform hover:scale-105'
            }`}
          >
            {completed ? (
              <span className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Module Completed</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Mark as Complete</span>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetail;
