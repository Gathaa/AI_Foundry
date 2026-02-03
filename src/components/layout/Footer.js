import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-dark-bg border-t border-gray-200 dark:border-dark-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">AI</span>
              </div>
              <span className="text-lg font-bold">AI Foundry</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md">
              Learn machine learning through interactive visualizations and hands-on examples.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Connect</h3>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/Gathaa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-200 dark:bg-dark-card rounded-xl flex items-center justify-center hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-all duration-300 transform hover:scale-110 hover:rotate-3"
                aria-label="GitHub Profile"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/aimen-guedhami/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-200 dark:bg-dark-card rounded-xl flex items-center justify-center hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-all duration-300 transform hover:scale-110 hover:-rotate-3"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-dark-border mt-8 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} AI Foundry. Built with passion by <a href="https://github.com/Gathaa" target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">Aimen Guedhami</a>.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
