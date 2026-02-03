import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, BookOpen } from 'lucide-react';
import { MODULES } from '../utils/constants';
import { useProgress } from '../contexts/ProgressContext';

const Modules = () => {
  const { isModuleComplete, getProgressPercentage } = useProgress();
  const overallProgress = getProgressPercentage();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Learning Modules
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Master machine learning through interactive lessons, visualizations, and hands-on exercises.
          </p>
          
          {overallProgress > 0 && (
            <div className="mt-6 p-4 bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                  {overallProgress}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-primary-600 to-accent-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${overallProgress}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((module, idx) => {
            const completed = isModuleComplete(module.id);
            return (
              <Link
                key={module.id}
                to={`/modules/${module.id}`}
                className="group relative bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border p-6 hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {completed && (
                  <div className="absolute top-4 right-4">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <div className="text-5xl mb-4">{module.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    {module.description}
                  </p>
                  {module.scenario && (
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <p className="text-xs font-semibold text-blue-900 dark:text-blue-300 mb-1">Real Scenario:</p>
                      <p className="text-xs text-blue-800 dark:text-blue-400">{module.scenario}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-dark-border">
                  <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{module.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <BookOpen className="w-3 h-3" />
                      <span>{module.lessons} lessons</span>
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Modules;
