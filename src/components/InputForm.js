import React, { useState } from 'react';

/**
 * InputForm Component
 * Form with all user input fields: Name, Job Title, Bio, Skills, Hobbies, Theme selection
 */
const InputForm = ({ onInputChange, theme, onThemeChange }) => {
  const [formData, setFormData] = useState({
    name: '',
    jobTitle: '',
    bio: '',
    skills: '',
    hobbies: '',
  });

  const [errors, setErrors] = useState({});

  // Handle input changes and update parent state
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    
    // Update parent component
    onInputChange(newFormData);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = 'Job Title is required';
    }
    if (!formData.bio.trim()) {
      newErrors.bio = 'Bio is required';
    }

    setErrors(newErrors);

    // If no errors, scroll to preview
    if (Object.keys(newErrors).length === 0) {
      const previewElement = document.getElementById('portfolio-preview');
      if (previewElement) {
        previewElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="John Doe"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name}</p>
          )}
        </div>

        {/* Job Title Field */}
        <div>
          <label
            htmlFor="jobTitle"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Job Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 ${
              errors.jobTitle ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Software Engineer"
          />
          {errors.jobTitle && (
            <p className="mt-1 text-sm text-red-500">{errors.jobTitle}</p>
          )}
        </div>

        {/* Bio Field */}
        <div>
          <label
            htmlFor="bio"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Bio <span className="text-red-500">*</span>
          </label>
          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="4"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 resize-none ${
              errors.bio ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Tell us about yourself..."
          />
          {errors.bio && (
            <p className="mt-1 text-sm text-red-500">{errors.bio}</p>
          )}
        </div>

        {/* Skills Field */}
        <div>
          <label
            htmlFor="skills"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Skills (comma-separated)
          </label>
          <input
            type="text"
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-800 dark:text-white dark:border-gray-600"
            placeholder="React, JavaScript, Node.js, Python"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Separate multiple skills with commas
          </p>
        </div>

        {/* Hobbies Field */}
        <div>
          <label
            htmlFor="hobbies"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Hobbies (comma-separated)
          </label>
          <input
            type="text"
            id="hobbies"
            name="hobbies"
            value={formData.hobbies}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-800 dark:text-white dark:border-gray-600"
            placeholder="Photography, Reading, Traveling"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Separate multiple hobbies with commas
          </p>
        </div>

        {/* Theme Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Color Theme
          </label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                theme === 'light'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
              }`}
            >
              <span className="font-medium text-gray-700 dark:text-gray-300">
                ☀️ Light
              </span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                theme === 'dark'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
              }`}
            >
              <span className="font-medium text-gray-700 dark:text-gray-300">
                🌙 Dark
              </span>
            </button>
          </div>
        </div>

        {/* Generate Portfolio Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Generate Portfolio
        </button>
      </form>
    </div>
  );
};

export default InputForm;
