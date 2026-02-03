import React, { useState, useMemo } from 'react';
import { Upload, FileText, BarChart3, X, TrendingUp, Activity } from 'lucide-react';
import Papa from 'papaparse';
import { 
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';

const DataExplorer = () => {
  const [data, setData] = useState(null);
  const [columns, setColumns] = useState([]);
  const [selectedColumns, setSelectedColumns] = useState({ x: '', y: '' });
  const [chartType, setChartType] = useState('scatter');
  const [fileName, setFileName] = useState('');

  // Calculate statistics for numeric columns
  const statistics = useMemo(() => {
    if (!data || columns.length === 0) return {};

    const stats = {};
    columns.forEach(col => {
      const values = data
        .map(row => parseFloat(row[col]))
        .filter(val => !isNaN(val));
      
      if (values.length > 0) {
        const sorted = [...values].sort((a, b) => a - b);
        const sum = values.reduce((a, b) => a + b, 0);
        const mean = sum / values.length;
        const median = sorted.length % 2 === 0
          ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
          : sorted[Math.floor(sorted.length / 2)];
        
        const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / values.length;
        const stdDev = Math.sqrt(variance);
        
        stats[col] = {
          count: values.length,
          mean: mean.toFixed(2),
          median: median.toFixed(2),
          stdDev: stdDev.toFixed(2),
          min: Math.min(...values).toFixed(2),
          max: Math.max(...values).toFixed(2),
          sum: sum.toFixed(2),
        };
      }
    });
    return stats;
  }, [data, columns]);

  // Calculate correlation between two numeric columns
  const correlation = useMemo(() => {
    if (!data || !selectedColumns.x || !selectedColumns.y) return null;

    const xValues = data.map(row => parseFloat(row[selectedColumns.x])).filter(v => !isNaN(v));
    const yValues = data.map(row => parseFloat(row[selectedColumns.y])).filter(v => !isNaN(v));
    
    if (xValues.length !== yValues.length || xValues.length === 0) return null;

    const xMean = xValues.reduce((a, b) => a + b, 0) / xValues.length;
    const yMean = yValues.reduce((a, b) => a + b, 0) / yValues.length;

    let numerator = 0;
    let xDenom = 0;
    let yDenom = 0;

    for (let i = 0; i < xValues.length; i++) {
      const xDiff = xValues[i] - xMean;
      const yDiff = yValues[i] - yMean;
      numerator += xDiff * yDiff;
      xDenom += xDiff * xDiff;
      yDenom += yDiff * yDiff;
    }

    const corr = numerator / Math.sqrt(xDenom * yDenom);
    return isNaN(corr) ? null : corr.toFixed(3);
  }, [data, selectedColumns]);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const parsedData = results.data.filter(row => {
          return Object.values(row).some(val => val !== '');
        });

        setData(parsedData);
        setColumns(Object.keys(parsedData[0] || {}));
        if (parsedData.length > 0) {
          const firstCols = Object.keys(parsedData[0]);
          setSelectedColumns({
            x: firstCols[0] || '',
            y: firstCols[1] || '',
          });
        }
      },
      error: (error) => {
        console.error('Error parsing CSV:', error);
        alert('Error parsing CSV file. Please check the format.');
      },
    });
  };

  const prepareChartData = () => {
    if (!data || !selectedColumns.x || !selectedColumns.y) return [];

    return data.map((row, idx) => {
      const xVal = parseFloat(row[selectedColumns.x]);
      const yVal = parseFloat(row[selectedColumns.y]);
      return {
        x: isNaN(xVal) ? idx : xVal,
        y: isNaN(yVal) ? 0 : yVal,
        name: `Point ${idx + 1}`,
      };
    }).filter(point => !isNaN(point.x) && !isNaN(point.y));
  };

  // Prepare histogram data
  const prepareHistogramData = (columnName) => {
    if (!data || !columnName) return [];
    const values = data.map(row => parseFloat(row[columnName])).filter(v => !isNaN(v));
    if (values.length === 0) return [];

    const min = Math.min(...values);
    const max = Math.max(...values);
    const bins = 10;
    const binWidth = (max - min) / bins;
    
    const histogram = Array(bins).fill(0).map((_, i) => ({
      range: `${(min + i * binWidth).toFixed(1)}-${(min + (i + 1) * binWidth).toFixed(1)}`,
      count: 0,
      mid: min + (i + 0.5) * binWidth,
    }));

    values.forEach(val => {
      const binIndex = Math.min(Math.floor((val - min) / binWidth), bins - 1);
      histogram[binIndex].count++;
    });

    return histogram;
  };

  // Prepare pie chart data (top values)
  const preparePieData = (columnName) => {
    if (!data || !columnName) return [];
    const valueCounts = {};
    data.forEach(row => {
      const val = row[columnName];
      if (val) valueCounts[val] = (valueCounts[val] || 0) + 1;
    });

    return Object.entries(valueCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, value]) => ({ name, value }));
  };

  const chartData = prepareChartData();
  const histogramData = prepareHistogramData(selectedColumns.y);
  const pieData = preparePieData(selectedColumns.x);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#14b8a6'];

  const clearData = () => {
    setData(null);
    setColumns([]);
    setSelectedColumns({ x: '', y: '' });
    setFileName('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Data Explorer
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Upload CSV files, analyze data with statistics, and visualize with interactive charts.
          </p>
        </div>

        {/* Upload Section */}
        {!data && (
          <div className="bg-white dark:bg-dark-card rounded-xl border-2 border-dashed border-gray-300 dark:border-dark-border p-12 text-center mb-8">
            <Upload className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Upload a CSV File
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Drag and drop your CSV file here, or click to browse
            </p>
            <label className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-lg font-semibold cursor-pointer hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              <FileText className="w-5 h-5 mr-2" />
              <span>Choose File</span>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        )}

        {/* Data Visualization */}
        {data && (
          <div className="space-y-6">
            {/* File Info */}
            <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{fileName}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    {data.length} rows, {columns.length} columns
                  </p>
                </div>
              </div>
              <button
                onClick={clearData}
                className="p-2 hover:bg-gray-100 dark:hover:bg-dark-surface rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* Statistics Panel */}
            {Object.keys(statistics).length > 0 && (
              <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Activity className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Statistical Summary</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(statistics).slice(0, 6).map(([col, stats]) => (
                    <div key={col} className="p-4 bg-gray-50 dark:bg-dark-surface rounded-lg">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3">{col}</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-gray-500 dark:text-gray-500">Count:</span>
                          <span className="ml-2 font-semibold text-gray-900 dark:text-white">{stats.count}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-500">Mean:</span>
                          <span className="ml-2 font-semibold text-primary-600 dark:text-primary-400">{stats.mean}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-500">Median:</span>
                          <span className="ml-2 font-semibold text-gray-900 dark:text-white">{stats.median}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-500">Std Dev:</span>
                          <span className="ml-2 font-semibold text-gray-900 dark:text-white">{stats.stdDev}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-500">Min:</span>
                          <span className="ml-2 font-semibold text-green-600 dark:text-green-400">{stats.min}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-500">Max:</span>
                          <span className="ml-2 font-semibold text-red-600 dark:text-red-400">{stats.max}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Chart Controls */}
            <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    X-Axis
                  </label>
                  <select
                    value={selectedColumns.x}
                    onChange={(e) => setSelectedColumns({ ...selectedColumns, x: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface text-gray-900 dark:text-white"
                  >
                    <option value="">Select column</option>
                    {columns.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Y-Axis
                  </label>
                  <select
                    value={selectedColumns.y}
                    onChange={(e) => setSelectedColumns({ ...selectedColumns, y: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface text-gray-900 dark:text-white"
                  >
                    <option value="">Select column</option>
                    {columns.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Chart Type
                  </label>
                  <select
                    value={chartType}
                    onChange={(e) => setChartType(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface text-gray-900 dark:text-white"
                  >
                    <option value="scatter">Scatter Plot</option>
                    <option value="line">Line Chart</option>
                    <option value="bar">Bar Chart</option>
                    <option value="area">Area Chart</option>
                    <option value="histogram">Histogram</option>
                    <option value="pie">Pie Chart</option>
                  </select>
                </div>
              </div>

              {/* Correlation */}
              {correlation && (
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-semibold text-blue-900 dark:text-blue-300">Correlation:</span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{correlation}</span>
                    <span className="text-xs text-blue-700 dark:text-blue-500">
                      {Math.abs(correlation) > 0.7 ? 'Strong' : Math.abs(correlation) > 0.3 ? 'Moderate' : 'Weak'} correlation
                    </span>
                  </div>
                </div>
              )}

              {/* Chart */}
              {chartData.length > 0 && chartType !== 'histogram' && chartType !== 'pie' && (
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'scatter' && (
                      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" name={selectedColumns.x} />
                        <YAxis dataKey="y" name={selectedColumns.y} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                        <Scatter name="Data" data={chartData} fill="#6366f1" />
                      </ScatterChart>
                    )}
                    {chartType === 'line' && (
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="y" stroke="#6366f1" strokeWidth={2} />
                      </LineChart>
                    )}
                    {chartType === 'bar' && (
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="y" fill="#6366f1" />
                      </BarChart>
                    )}
                    {chartType === 'area' && (
                      <AreaChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="x" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="y" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                      </AreaChart>
                    )}
                  </ResponsiveContainer>
                </div>
              )}

              {/* Histogram */}
              {chartType === 'histogram' && histogramData.length > 0 && (
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={histogramData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#6366f1" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Pie Chart */}
              {chartType === 'pie' && pieData.length > 0 && (
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Tooltip />
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}

              {chartData.length === 0 && chartType !== 'histogram' && chartType !== 'pie' && (
                <div className="h-96 flex items-center justify-center text-gray-400 dark:text-gray-600">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Select columns to visualize</p>
                  </div>
                </div>
              )}
            </div>

            {/* Data Preview */}
            <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-dark-border overflow-hidden">
              <div className="p-4 bg-gray-50 dark:bg-dark-surface border-b border-gray-200 dark:border-dark-border">
                <h3 className="font-semibold text-gray-900 dark:text-white">Data Preview</h3>
              </div>
              <div className="overflow-x-auto max-h-96">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 dark:bg-dark-surface sticky top-0">
                    <tr>
                      {columns.map((col) => (
                        <th
                          key={col}
                          className="px-4 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-dark-border"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.slice(0, 10).map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-200 dark:border-dark-border">
                        {columns.map((col) => (
                          <td
                            key={col}
                            className="px-4 py-3 text-gray-600 dark:text-gray-400"
                          >
                            {row[col] || '-'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataExplorer;
