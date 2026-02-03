import React from 'react';

/**
 * TemplateSelector Component
 * Allows users to select from different portfolio templates
 */
const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and contemporary design',
      preview: '🎨',
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional and professional',
      preview: '📄',
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
        Choose a Template
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onTemplateChange(template.id)}
            className={`p-6 rounded-xl border-2 transition-all duration-200 transform hover:scale-105 ${
              selectedTemplate === template.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900 shadow-lg'
                : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
            }`}
          >
            <div className="text-center">
              <div className="text-5xl mb-4">{template.preview}</div>
              <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                {template.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {template.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
