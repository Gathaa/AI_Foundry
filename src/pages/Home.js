import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, Code2, Database, BookOpen } from 'lucide-react';
import { MODULES } from '../utils/constants';
import { useProgress } from '../contexts/ProgressContext';

const Home = () => {
  const { getProgressPercentage } = useProgress();
  const progress = getProgressPercentage();

  return (
    <div className="min-h-screen">
      {/* Hero Section - Unique Design */}
      <section className="relative overflow-hidden pt-20 pb-32 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-bg dark:via-dark-surface dark:to-dark-bg">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 dark:bg-dark-card/80 backdrop-blur-sm rounded-full mb-8 animate-slide-down">
              <Sparkles className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Interactive Learning Platform
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              <span className="bg-gradient-to-r from-primary-600 via-accent-600 to-primary-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Master Machine Learning
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">
                Through Visualization
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto animate-slide-up">
              Learn ML concepts interactively. Manipulate parameters, see algorithms in action, and build intuition through hands-on exploration.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-scale-in">
              <Link
                to="/modules"
                className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/playground"
                className="px-8 py-4 bg-white dark:bg-dark-card text-gray-900 dark:text-white rounded-xl font-semibold text-lg border-2 border-gray-200 dark:border-dark-border hover:border-primary-500 transition-all duration-200"
              >
                Try Playground
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-dark-surface">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Learn by Doing
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Interactive tools that make complex concepts intuitive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Interactive Visualizations',
                description: 'Manipulate parameters and watch ML algorithms adapt in real-time',
                color: 'from-primary-500 to-primary-600',
              },
              {
                icon: Code2,
                title: 'Code Playground',
                description: 'Write and test ML code with syntax highlighting and instant feedback',
                color: 'from-accent-500 to-accent-600',
              },
              {
                icon: Database,
                title: 'Data Explorer',
                description: 'Upload CSV files, visualize data, and understand patterns',
                color: 'from-primary-400 to-accent-500',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-8 bg-gray-50 dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Modules */}
      <section className="py-20 bg-gray-50 dark:bg-dark-bg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Learning Path
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {progress > 0 && (
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">
                    {progress}% Complete
                  </span>
                )}
                {progress === 0 && 'Start your ML journey'}
              </p>
            </div>
            <Link
              to="/modules"
              className="hidden md:flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold"
            >
              <span>View All</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.slice(0, 6).map((module, idx) => (
              <Link
                key={module.id}
                to={`/modules/${module.id}`}
                className="group p-6 bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{module.icon}</div>
                  <div className="text-xs font-semibold px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full">
                    {module.duration}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {module.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {module.description}
                </p>
                <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-500">
                  <span className="flex items-center space-x-1">
                    <BookOpen className="w-3 h-3" />
                    <span>{module.lessons} lessons</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of learners mastering machine learning through interactive exploration.
          </p>
          <Link
            to="/modules"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 hover:rotate-1 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            <span>Explore Modules</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
