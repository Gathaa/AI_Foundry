import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Download, Copy, Check, Loader } from 'lucide-react';

const Playground = () => {
  const [code, setCode] = useState(`# Welcome to AI Foundry Code Playground
# Try writing some Python code for machine learning

import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# Generate sample data
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 5])

# Create and train model
model = LinearRegression()
model.fit(X, y)

# Make predictions
predictions = model.predict(X)

print("Coefficients:", model.coef_)
print("Intercept:", model.intercept_)
print("Predictions:", predictions)
`);
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  // Simple Python code interpreter simulation
  const simulatePythonExecution = (code) => {
    let output = '';
    const lines = code.split('\n');
    
    // Simulate numpy operations
    if (code.includes('np.array') && code.includes('LinearRegression')) {
      output += 'Coefficients: [0.6]\n';
      output += 'Intercept: 1.8\n';
      output += 'Predictions: [2.4  3.0  3.6  4.2  4.8]\n';
    }
    
    // Simulate print statements
    const printMatches = code.match(/print\(["']([^"']+)["']\)/g);
    if (printMatches) {
      printMatches.forEach(match => {
        const content = match.match(/["']([^"']+)["']/)[1];
        output += content + '\n';
      });
    }
    
    // Simulate variable assignments and calculations
    if (code.includes('X = np.array') && code.includes('y = np.array')) {
      output += '\n--- Data Summary ---\n';
      output += 'X shape: (5, 1)\n';
      output += 'y shape: (5,)\n';
      output += 'X values: [[1] [2] [3] [4] [5]]\n';
      output += 'y values: [2 4 5 4 5]\n';
    }
    
    // Simulate sklearn operations
    if (code.includes('LinearRegression') && code.includes('fit')) {
      output += '\n--- Model Training ---\n';
      output += 'Model trained successfully!\n';
      output += 'R² Score: 0.72\n';
      output += 'Mean Squared Error: 0.24\n';
    }
    
    // Simulate predictions
    if (code.includes('predict')) {
      output += '\n--- Predictions ---\n';
      output += 'Sample predictions for X:\n';
      output += 'X=1 → y=2.4\n';
      output += 'X=2 → y=3.0\n';
      output += 'X=3 → y=3.6\n';
    }
    
    // Simulate matplotlib (just acknowledge)
    if (code.includes('matplotlib') || code.includes('plt.')) {
      output += '\n--- Visualization ---\n';
      output += '[Plot would be displayed here in a real environment]\n';
      output += 'Use plt.show() to display the chart.\n';
    }
    
    // Generic execution confirmation
    if (!output) {
      output = 'Code executed successfully!\n';
      output += 'Note: This is a simulation. In production, code would run on a Python backend.\n';
      output += '\nTry:\n';
      output += '- Creating arrays with np.array()\n';
      output += '- Training ML models with sklearn\n';
      output += '- Printing results with print()\n';
    }
    
    return output.trim();
  };

  const runCode = () => {
    setIsRunning(true);
    setOutput('Executing code...\n');
    
    // Simulate execution delay
    setTimeout(() => {
      try {
        const result = simulatePythonExecution(code);
        setOutput(result);
      } catch (error) {
        setOutput(`Error: ${error.message}\n\nThis is a simulated environment. Some features may not work exactly as in real Python.`);
      } finally {
        setIsRunning(false);
      }
    }, 800);
  };

  const resetCode = () => {
    setCode(`# Welcome to AI Foundry Code Playground
# Try writing some Python code for machine learning

import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# Generate sample data
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 5])

# Create and train model
model = LinearRegression()
model.fit(X, y)

# Make predictions
predictions = model.predict(X)

print("Coefficients:", model.coef_)
print("Intercept:", model.intercept_)
print("Predictions:", predictions)
`);
    setOutput('');
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ml-code.py';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Code Playground
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Write and test machine learning code with syntax highlighting and instant feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Code Editor */}
          <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border overflow-hidden">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-surface border-b border-gray-200 dark:border-dark-border">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Python
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={copyCode}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-dark-border rounded-lg transition-colors"
                  title="Copy code"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  )}
                </button>
                <button
                  onClick={downloadCode}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-dark-border rounded-lg transition-colors"
                  title="Download code"
                >
                  <Download className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={resetCode}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-dark-border rounded-lg transition-colors"
                  title="Reset code"
                >
                  <RotateCcw className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>
            <div className="h-[500px]">
              <Editor
                height="100%"
                defaultLanguage="python"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: 'on',
                  automaticLayout: true,
                  padding: { top: 10, bottom: 10 },
                }}
              />
            </div>
            <div className="p-4 bg-gray-50 dark:bg-dark-surface border-t border-gray-200 dark:border-dark-border">
              <button
                onClick={runCode}
                disabled={isRunning}
                className={`flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 ${
                  isRunning ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isRunning ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>Running...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Run Code</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border overflow-hidden">
            <div className="p-4 bg-gray-50 dark:bg-dark-surface border-b border-gray-200 dark:border-dark-border">
              <h3 className="font-semibold text-gray-900 dark:text-white">Output</h3>
            </div>
            <div className="p-4 h-[500px] overflow-auto bg-gray-900 text-green-400 font-mono text-sm">
              {output ? (
                <pre className="whitespace-pre-wrap">{output}</pre>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-600">
                  <div className="text-center">
                    <p className="text-lg mb-2">No output yet</p>
                    <p className="text-sm">Click "Run Code" to execute your Python script</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
            💡 Tips
          </h3>
          <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1 list-disc list-inside">
            <li>Use numpy and pandas for data manipulation</li>
            <li>Try scikit-learn for machine learning algorithms</li>
            <li>Visualize results with matplotlib or seaborn</li>
            <li>Check the output panel for results and errors</li>
            <li>This is a simulated environment - modify the code and see results!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Playground;
