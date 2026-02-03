import React, { useState, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, LineChart } from 'recharts';
import { Sliders, RotateCcw } from 'lucide-react';

/**
 * Interactive Linear Regression Visualization
 * Users can adjust parameters and see the regression line update in real-time
 */
const LinearRegressionViz = () => {
  const [slope, setSlope] = useState(2);
  const [intercept, setIntercept] = useState(1);
  const [noise, setNoise] = useState(0.5);
  const [dataPoints, setDataPoints] = useState([]);
  const [regressionLine, setRegressionLine] = useState([]);

  // Generate sample data points
  useEffect(() => {
    const generateData = () => {
      const points = [];
      const line = [];
      const minX = 0;
      const maxX = 10;

      // Generate scatter points with noise
      for (let i = 0; i < 20; i++) {
        const x = Math.random() * (maxX - minX) + minX;
        const trueY = slope * x + intercept;
        const noisyY = trueY + (Math.random() - 0.5) * noise * 5;
        points.push({ x: parseFloat(x.toFixed(2)), y: parseFloat(noisyY.toFixed(2)) });
      }

      // Generate regression line points
      for (let x = minX; x <= maxX; x += 0.5) {
        const y = slope * x + intercept;
        line.push({ x: parseFloat(x.toFixed(2)), y: parseFloat(y.toFixed(2)) });
      }

      setDataPoints(points);
      setRegressionLine(line);
    };

    generateData();
  }, [slope, intercept, noise]);

  const resetToDefault = () => {
    setSlope(2);
    setIntercept(1);
    setNoise(0.5);
  };

  // Calculate R² (coefficient of determination)
  const calculateR2 = () => {
    if (dataPoints.length === 0) return 0;
    
    const meanY = dataPoints.reduce((sum, p) => sum + p.y, 0) / dataPoints.length;
    const ssRes = dataPoints.reduce((sum, p) => {
      const predicted = slope * p.x + intercept;
      return sum + Math.pow(p.y - predicted, 2);
    }, 0);
    const ssTot = dataPoints.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0);
    
    return ssTot === 0 ? 0 : parseFloat((1 - ssRes / ssTot).toFixed(3));
  };

  const r2 = calculateR2();

  return (
    <div className="w-full bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Linear Regression Visualization
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Adjust parameters to see how they affect the regression line
          </p>
        </div>
        <button
          onClick={resetToDefault}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-border transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Chart */}
      <div className="mb-6">
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="X" 
              domain={[0, 10]}
              stroke="#6b7280"
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Y" 
              stroke="#6b7280"
            />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Scatter 
              name="Data Points" 
              data={dataPoints} 
              fill="#6366f1" 
              shape="circle"
            />
            <Line
              type="monotone"
              dataKey="y"
              data={regressionLine}
              stroke="#d946ef"
              strokeWidth={3}
              dot={false}
              name="Regression Line"
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center space-x-2">
              <Sliders className="w-4 h-4" />
              <span>Slope (m)</span>
            </label>
            <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
              {slope.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.1"
            value={slope}
            onChange={(e) => setSlope(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Controls the steepness of the line
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center space-x-2">
              <Sliders className="w-4 h-4" />
              <span>Intercept (b)</span>
            </label>
            <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
              {intercept.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.1"
            value={intercept}
            onChange={(e) => setIntercept(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Controls where the line crosses the Y-axis
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center space-x-2">
              <Sliders className="w-4 h-4" />
              <span>Noise Level</span>
            </label>
            <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
              {noise.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={noise}
            onChange={(e) => setNoise(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Controls data point scatter
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-dark-surface rounded-lg">
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mb-1">Equation</div>
          <div className="text-sm font-mono text-gray-900 dark:text-white">
            y = {slope.toFixed(2)}x + {intercept.toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mb-1">R² Score</div>
          <div className="text-sm font-semibold text-primary-600 dark:text-primary-400">
            {r2}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinearRegressionViz;
