import React, { useEffect, useState } from 'react';

/**
 * PortfolioPreview Component
 * Dynamically displays user input in a professional portfolio layout
 * Updates live as user types
 */
const PortfolioPreview = ({ formData, theme, template }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Parse comma-separated strings into arrays
  const skills = formData.skills
    ? formData.skills.split(',').map((s) => s.trim()).filter((s) => s)
    : [];
  const hobbies = formData.hobbies
    ? formData.hobbies.split(',').map((h) => h.trim()).filter((h) => h)
    : [];

  // Download portfolio as HTML
  const downloadPortfolio = () => {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${formData.name || 'Portfolio'}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    </style>
</head>
<body class="${theme === 'dark' ? 'dark bg-gray-900' : 'bg-white'}">
    <div class="min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}">
        <!-- Header Section -->
        <header class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
            <div class="container mx-auto px-4 text-center">
                <h1 class="text-5xl font-bold mb-4">${formData.name || 'Your Name'}</h1>
                <p class="text-2xl opacity-90">${formData.jobTitle || 'Your Job Title'}</p>
            </div>
        </header>

        <!-- About Section -->
        <section class="py-16 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}">
            <div class="container mx-auto px-4">
                <h2 class="text-3xl font-bold mb-6 text-center">About Me</h2>
                <p class="max-w-3xl mx-auto text-lg leading-relaxed text-center">
                    ${formData.bio || 'Your bio will appear here...'}
                </p>
            </div>
        </section>

        <!-- Skills Section -->
        ${skills.length > 0 ? `
        <section class="py-16">
            <div class="container mx-auto px-4">
                <h2 class="text-3xl font-bold mb-8 text-center">Skills</h2>
                <div class="flex flex-wrap justify-center gap-4">
                    ${skills.map(skill => `
                        <span class="px-6 py-3 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full font-semibold">
                            ${skill}
                        </span>
                    `).join('')}
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Hobbies Section -->
        ${hobbies.length > 0 ? `
        <section class="py-16 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}">
            <div class="container mx-auto px-4">
                <h2 class="text-3xl font-bold mb-8 text-center">Hobbies</h2>
                <div class="flex flex-wrap justify-center gap-4">
                    ${hobbies.map(hobby => `
                        <span class="px-6 py-3 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full font-semibold">
                            ${hobby}
                        </span>
                    `).join('')}
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Contact Section -->
        <footer class="py-12 bg-gray-900 text-white text-center">
            <p class="text-lg">© ${new Date().getFullYear()} ${formData.name || 'Portfolio'}. All rights reserved.</p>
        </footer>
    </div>
</body>
</html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.name || 'portfolio'}-portfolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="portfolio-preview"
      className={`min-h-screen py-12 transition-all duration-500 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Preview Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Portfolio Preview
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            See how your portfolio will look
          </p>
        </div>

        {/* Portfolio Content */}
        <div
          className={`max-w-5xl mx-auto rounded-2xl shadow-2xl overflow-hidden ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}
        >
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-8 text-center">
            <h1 className="text-5xl font-bold mb-4 animate-fade-in">
              {formData.name || 'Your Name'}
            </h1>
            <p className="text-2xl opacity-90">
              {formData.jobTitle || 'Your Job Title'}
            </p>
          </div>

          {/* About Section */}
          <section className={`py-12 px-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-white">
              About Me
            </h2>
            <p className="max-w-3xl mx-auto text-lg leading-relaxed text-center text-gray-700 dark:text-gray-300">
              {formData.bio || 'Your bio will appear here...'}
            </p>
          </section>

          {/* Skills Section */}
          {skills.length > 0 && (
            <section className="py-12 px-8">
              <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">
                Skills
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-6 py-3 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full font-semibold transform hover:scale-110 transition-transform duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Hobbies Section */}
          {hobbies.length > 0 && (
            <section className={`py-12 px-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">
                Hobbies
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                {hobbies.map((hobby, index) => (
                  <span
                    key={index}
                    className="px-6 py-3 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full font-semibold transform hover:scale-110 transition-transform duration-200 cursor-default"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Contact Section */}
          <footer className={`py-8 px-8 text-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <p className="text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} {formData.name || 'Portfolio'}. All rights reserved.
            </p>
          </footer>
        </div>

        {/* Download Button */}
        <div className="text-center mt-8">
          <button
            onClick={downloadPortfolio}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            📥 Download Portfolio as HTML
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPreview;
