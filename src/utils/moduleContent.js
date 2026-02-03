// Real module content with scenarios and examples
import LinearRegressionViz from '../components/features/LinearRegressionViz';

export const MODULE_CONTENT = {
  intro: {
    overview: `Machine Learning (ML) is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed for every task. Think of it like teaching a child to recognize cats: instead of describing every possible cat, you show them many cat pictures, and they learn the pattern.`,
    realWorldExample: `Netflix uses ML to recommend movies you might like based on your viewing history. Amazon suggests products based on what you've bought before. Your email spam filter learns which emails are spam by analyzing millions of examples.`,
    lessons: [
      {
        id: 1,
        title: 'What is Machine Learning?',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              <strong className="text-primary-600 dark:text-primary-400">Machine Learning</strong> is the science of getting computers to act without being explicitly programmed. 
              Instead of writing rules like "if email contains 'free money', mark as spam," ML systems learn patterns from data.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded">
              <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Real Scenario:</p>
              <p className="text-blue-800 dark:text-blue-400">
                Gmail's spam filter analyzed billions of emails to learn what spam looks like. 
                It didn't need a programmer to list every spam word—it learned patterns automatically.
              </p>
            </div>
          </div>
        ),
      },
      {
        id: 2,
        title: 'Types of Machine Learning',
        type: 'text',
        content: (
          <div className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <h4 className="font-bold text-green-900 dark:text-green-300 mb-2">Supervised Learning</h4>
                <p className="text-sm text-green-800 dark:text-green-400">
                  Learning with labeled examples. Like teaching with answer keys.
                </p>
                <p className="text-xs text-green-700 dark:text-green-500 mt-2">
                  <strong>Example:</strong> Predicting house prices from size, location, bedrooms
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-2">Unsupervised Learning</h4>
                <p className="text-sm text-purple-800 dark:text-purple-400">
                  Finding patterns in data without labels. Like discovering hidden groups.
                </p>
                <p className="text-xs text-purple-700 dark:text-purple-500 mt-2">
                  <strong>Example:</strong> Grouping customers by shopping behavior
                </p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                <h4 className="font-bold text-orange-900 dark:text-orange-300 mb-2">Reinforcement Learning</h4>
                <p className="text-sm text-orange-800 dark:text-orange-400">
                  Learning through trial and error with rewards.
                </p>
                <p className="text-xs text-orange-700 dark:text-orange-500 mt-2">
                  <strong>Example:</strong> AI playing chess or self-driving cars
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: 3,
        title: 'Real-World Applications',
        type: 'text',
        content: (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-4 bg-white dark:bg-dark-surface rounded-lg border border-gray-200 dark:border-dark-border">
                <span className="text-2xl">🏥</span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Healthcare</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ML models analyze medical images to detect cancer earlier than human doctors. 
                    IBM Watson helps diagnose diseases by analyzing patient data and medical literature.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-white dark:bg-dark-surface rounded-lg border border-gray-200 dark:border-dark-border">
                <span className="text-2xl">🚗</span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Autonomous Vehicles</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Tesla's Autopilot uses ML to recognize objects, predict other drivers' behavior, 
                    and make real-time driving decisions.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-4 bg-white dark:bg-dark-surface rounded-lg border border-gray-200 dark:border-dark-border">
                <span className="text-2xl">💰</span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Finance</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Banks use ML to detect fraudulent transactions in real-time. 
                    Credit scoring models predict loan default risk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ),
      },
    ],
  },
  preprocessing: {
    overview: `Before feeding data to ML models, we must clean and prepare it. Real-world data is messy: missing values, outliers, inconsistent formats. Data preprocessing transforms raw data into a format that ML algorithms can understand.`,
    realWorldExample: `Imagine analyzing customer purchase data. Some entries have missing ages, prices in different currencies, dates in various formats. Preprocessing standardizes everything: converts currencies, fills missing values, normalizes dates.`,
    lessons: [
      {
        id: 1,
        title: 'Handling Missing Data',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Real datasets often have missing values. A customer survey might have 30% missing age data.
            </p>
            <div className="bg-gray-50 dark:bg-dark-surface p-4 rounded-lg">
              <p className="font-mono text-sm mb-2">Example Dataset:</p>
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-200 dark:bg-dark-border">
                    <th className="border p-2">Name</th>
                    <th className="border p-2">Age</th>
                    <th className="border p-2">Income</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="border p-2">John</td><td className="border p-2">25</td><td className="border p-2">50000</td></tr>
                  <tr><td className="border p-2">Sarah</td><td className="border p-2 text-red-600">NaN</td><td className="border p-2">60000</td></tr>
                  <tr><td className="border p-2">Mike</td><td className="border p-2">30</td><td className="border p-2 text-red-600">NaN</td></tr>
                </tbody>
              </table>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-gray-900 dark:text-white">Solutions:</p>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li><strong>Mean/Median imputation:</strong> Fill missing age with average age (28)</li>
                <li><strong>Drop rows:</strong> Remove incomplete records (loses data)</li>
                <li><strong>Forward fill:</strong> Use previous value (for time series)</li>
              </ul>
            </div>
          </div>
        ),
      },
      {
        id: 2,
        title: 'Feature Scaling',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              ML algorithms work better when features are on similar scales. Age (0-100) and Income (0-200000) 
              are vastly different scales.
            </p>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded">
              <p className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Why it matters:</p>
              <p className="text-yellow-800 dark:text-yellow-400 text-sm">
                Without scaling, algorithms like K-means or neural networks will be dominated by the feature 
                with larger values (income), ignoring age completely.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-dark-surface rounded-lg">
                <p className="font-semibold mb-2">Before Scaling:</p>
                <p className="text-xs font-mono">Age: 25, Income: 50000</p>
                <p className="text-xs font-mono">Age: 30, Income: 100000</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-dark-surface rounded-lg">
                <p className="font-semibold mb-2">After Normalization:</p>
                <p className="text-xs font-mono">Age: 0.25, Income: 0.25</p>
                <p className="text-xs font-mono">Age: 0.30, Income: 0.50</p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: 3,
        title: 'Data Visualization',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Visualizing data helps identify patterns, outliers, and relationships before modeling.
            </p>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="font-semibold text-blue-900 dark:text-blue-300 mb-2">📊 Scatter Plot</p>
                <p className="text-sm text-blue-800 dark:text-blue-400">
                  Shows relationship between two variables. Example: House size vs. Price reveals if larger houses cost more.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="font-semibold text-green-900 dark:text-green-300 mb-2">📈 Histogram</p>
                <p className="text-sm text-green-800 dark:text-green-400">
                  Shows distribution of a single variable. Example: Customer age distribution reveals if most customers are 25-35.
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="font-semibold text-purple-900 dark:text-purple-300 mb-2">📉 Box Plot</p>
                <p className="text-sm text-purple-800 dark:text-purple-400">
                  Identifies outliers. Example: A box plot of salaries shows if some employees earn unusually high amounts.
                </p>
              </div>
            </div>
          </div>
        ),
      },
    ],
  },
  supervised: {
    overview: `Supervised learning uses labeled training data to learn a mapping from inputs to outputs. Like a teacher showing examples with answers, the algorithm learns patterns to make predictions on new, unseen data.`,
    realWorldExample: `Email spam detection: You train with thousands of emails labeled "spam" or "not spam." The model learns patterns (certain words, sender addresses) and can then classify new emails.`,
    lessons: [
      {
        id: 1,
        title: 'Linear Regression - Predicting Continuous Values',
        type: 'interactive',
        content: <LinearRegressionViz />,
      },
      {
        id: 2,
        title: 'Real Example: House Price Prediction',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              A real estate company wants to predict house prices. They have data on:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
              <li>House size (sq ft)</li>
              <li>Number of bedrooms</li>
              <li>Location (zip code)</li>
              <li>Age of house</li>
              <li>Actual sale price (what we want to predict)</li>
            </ul>
            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded">
              <p className="font-semibold text-green-900 dark:text-green-300 mb-2">The Model:</p>
              <p className="text-green-800 dark:text-green-400 text-sm mb-2">
                After training on 10,000 house sales, the model learns:
              </p>
              <p className="font-mono text-sm bg-white dark:bg-dark-surface p-2 rounded">
                Price = 50 × Size + 20,000 × Bedrooms + 5,000 × Location_Score - 1,000 × Age + 100,000
              </p>
              <p className="text-green-800 dark:text-green-400 text-sm mt-2">
                Now it can predict: A 2000 sq ft, 3-bedroom house in a good location built 5 years ago = $235,000
              </p>
            </div>
          </div>
        ),
      },
      {
        id: 3,
        title: 'Classification - Predicting Categories',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Classification predicts discrete categories. Instead of "how much?" it answers "which category?"
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">Email Spam Detection</h4>
                <p className="text-sm text-blue-800 dark:text-blue-400 mb-2">Input: Email content</p>
                <p className="text-sm text-blue-800 dark:text-blue-400 mb-2">Output: "Spam" or "Not Spam"</p>
                <p className="text-xs text-blue-700 dark:text-blue-500">
                  Gmail uses this to filter your inbox automatically
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-2">Medical Diagnosis</h4>
                <p className="text-sm text-purple-800 dark:text-purple-400 mb-2">Input: Patient symptoms, test results</p>
                <p className="text-sm text-purple-800 dark:text-purple-400 mb-2">Output: Disease category</p>
                <p className="text-xs text-purple-700 dark:text-purple-500">
                  Helps doctors identify diseases from medical images
                </p>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-dark-surface p-4 rounded-lg">
              <p className="font-semibold mb-2">How it works:</p>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>Train on thousands of labeled examples (spam/not spam emails)</li>
                <li>Model learns patterns: spam emails often contain "free", "click here", suspicious links</li>
                <li>New email arrives → model checks for these patterns → predicts "spam" or "not spam"</li>
              </ol>
            </div>
          </div>
        ),
      },
      {
        id: 4,
        title: 'Decision Trees - Making Decisions Step by Step',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Decision trees make predictions by asking a series of yes/no questions, like a flowchart.
            </p>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border-l-4 border-yellow-500">
              <p className="font-semibold text-yellow-900 dark:text-yellow-300 mb-3">Example: Should I play tennis today?</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="font-mono bg-white dark:bg-dark-surface px-2 py-1 rounded">Is it sunny?</span>
                  <span>→</span>
                  <span className="text-yellow-800 dark:text-yellow-400">Yes</span>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <span className="font-mono bg-white dark:bg-dark-surface px-2 py-1 rounded">Is humidity low?</span>
                  <span>→</span>
                  <span className="text-green-600 dark:text-green-400">Yes → Play tennis! 🎾</span>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <span className="font-mono bg-white dark:bg-dark-surface px-2 py-1 rounded">Is humidity low?</span>
                  <span>→</span>
                  <span className="text-red-600 dark:text-red-400">No → Don't play</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono bg-white dark:bg-dark-surface px-2 py-1 rounded">Is it sunny?</span>
                  <span>→</span>
                  <span className="text-yellow-800 dark:text-yellow-400">No</span>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <span className="text-red-600 dark:text-red-400">→ Don't play</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Real use:</strong> Banks use decision trees to approve loans. 
              &quot;Is income &gt; $50k? Is credit score &gt; 700? Is debt-to-income &lt; 30%?&quot; → Approve/Deny
            </p>
          </div>
        ),
      },
    ],
  },
  unsupervised: {
    overview: `Unsupervised learning finds hidden patterns in data without labeled examples. It's like exploring a new city without a map—you discover neighborhoods and groups organically.`,
    realWorldExample: `Netflix groups users with similar viewing habits. Amazon clusters products that are often bought together. No one labeled these groups—the algorithm discovered them.`,
    lessons: [
      {
        id: 1,
        title: 'Clustering - Finding Hidden Groups',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Clustering groups similar data points together without knowing the groups in advance.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="font-semibold text-blue-900 dark:text-blue-300 mb-3">Real Scenario: Customer Segmentation</p>
              <p className="text-sm text-blue-800 dark:text-blue-400 mb-3">
                An e-commerce company has customer data but doesn't know how to group them for marketing.
              </p>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white dark:bg-dark-surface p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-bold text-sm mb-1">Group 1: Budget Shoppers</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Low spending, frequent small purchases, price-sensitive
                  </p>
                </div>
                <div className="bg-white dark:bg-dark-surface p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-bold text-sm mb-1">Group 2: Premium Buyers</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    High spending, infrequent large purchases, brand-focused
                  </p>
                </div>
                <div className="bg-white dark:bg-dark-surface p-3 rounded border border-blue-200 dark:border-blue-800">
                  <p className="font-bold text-sm mb-1">Group 3: Occasional Shoppers</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Medium spending, seasonal purchases, deal-seekers
                  </p>
                </div>
              </div>
              <p className="text-sm text-blue-800 dark:text-blue-400 mt-3">
                Now the company can send targeted emails: discounts to Group 1, premium products to Group 2.
              </p>
            </div>
          </div>
        ),
      },
      {
        id: 2,
        title: 'K-Means Clustering Explained',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              K-Means is the most popular clustering algorithm. It finds K clusters by minimizing distances.
            </p>
            <div className="bg-gray-50 dark:bg-dark-surface p-4 rounded-lg">
              <p className="font-semibold mb-3">Step-by-step process:</p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><strong>Choose K:</strong> Decide how many groups you want (e.g., K=3 for 3 customer segments)</li>
                <li><strong>Place centroids:</strong> Randomly place 3 center points</li>
                <li><strong>Assign points:</strong> Each customer assigned to nearest centroid</li>
                <li><strong>Update centroids:</strong> Move centroids to center of their groups</li>
                <li><strong>Repeat:</strong> Steps 3-4 until groups stop changing</li>
              </ol>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded">
              <p className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Visual Example:</p>
              <p className="text-sm text-yellow-800 dark:text-yellow-400">
                Imagine plotting customers on a graph (spending vs. frequency). 
                K-Means finds 3 natural clusters—like finding 3 neighborhoods on a map.
              </p>
            </div>
          </div>
        ),
      },
      {
        id: 3,
        title: 'Dimensionality Reduction - Simplifying Data',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Real datasets have hundreds of features. Dimensionality reduction finds the most important ones, 
              like summarizing a 500-page book into key points.
            </p>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <p className="font-semibold text-purple-900 dark:text-purple-300 mb-3">Example: Image Compression</p>
              <p className="text-sm text-purple-800 dark:text-purple-400 mb-3">
                A photo has millions of pixels (dimensions). PCA (Principal Component Analysis) finds the 
                most important patterns and reconstructs the image with 90% less data.
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-white dark:bg-dark-surface p-3 rounded">
                  <p className="font-semibold mb-1">Original:</p>
                  <p>2,000,000 pixels</p>
                  <p>10 MB file size</p>
                </div>
                <div className="bg-white dark:bg-dark-surface p-3 rounded">
                  <p className="font-semibold mb-1">After PCA:</p>
                  <p>200,000 pixels</p>
                  <p>1 MB file size</p>
                  <p className="text-green-600 dark:text-green-400">90% smaller, looks almost identical!</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Real use:</strong> Spotify uses this to recommend music. Instead of analyzing 1000 song features, 
              it reduces to 10 key dimensions that capture the essence.
            </p>
          </div>
        ),
      },
    ],
  },
  evaluation: {
    overview: `How do you know if your ML model is good? Evaluation metrics measure performance. A model that's 99% accurate might still be terrible if it fails on the 1% that matters most.`,
    realWorldExample: `A medical diagnosis model with 95% accuracy sounds great, but if it misses 5% of cancer cases, that's catastrophic. We need metrics that reflect real-world impact.`,
    lessons: [
      {
        id: 1,
        title: 'Accuracy vs. Precision vs. Recall',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Different metrics tell different stories. Choosing the right one depends on your problem.
            </p>
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border-l-4 border-red-500">
              <p className="font-semibold text-red-900 dark:text-red-300 mb-3">Example: Spam Detection</p>
              <p className="text-sm text-red-800 dark:text-red-400 mb-3">
                Out of 1000 emails: 100 are spam, 900 are not spam
              </p>
              <div className="space-y-2 text-sm">
                <div className="bg-white dark:bg-dark-surface p-3 rounded">
                  <p className="font-semibold mb-1">Model A: Always says "not spam"</p>
                  <p className="text-xs">Accuracy: 90% (correctly identifies 900/1000)</p>
                  <p className="text-xs text-red-600">But misses ALL spam! Useless!</p>
                </div>
                <div className="bg-white dark:bg-dark-surface p-3 rounded">
                  <p className="font-semibold mb-1">Model B: Catches 80 spam, marks 50 good emails as spam</p>
                  <p className="text-xs">Accuracy: 87% (870/1000 correct)</p>
                  <p className="text-xs text-green-600">Precision: 80/(80+50) = 61.5%</p>
                  <p className="text-xs text-green-600">Recall: 80/100 = 80% (catches 80% of spam)</p>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="font-bold text-blue-900 dark:text-blue-300 mb-2">Accuracy</p>
                <p className="text-xs text-blue-800 dark:text-blue-400">
                  Overall correctness. Good for balanced datasets.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="font-bold text-green-900 dark:text-green-300 mb-2">Precision</p>
                <p className="text-xs text-green-800 dark:text-green-400">
                  Of predicted positives, how many were actually positive? (Quality)
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="font-bold text-purple-900 dark:text-purple-300 mb-2">Recall</p>
                <p className="text-xs text-purple-800 dark:text-purple-400">
                  Of actual positives, how many did we catch? (Coverage)
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: 2,
        title: 'Confusion Matrix - Visualizing Performance',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              A confusion matrix shows exactly where your model succeeds and fails.
            </p>
            <div className="bg-gray-50 dark:bg-dark-surface p-4 rounded-lg">
              <p className="font-semibold mb-3">Example: Disease Detection (1000 patients)</p>
              <table className="w-full text-sm border-collapse border-2 border-gray-300 dark:border-dark-border">
                <thead>
                  <tr className="bg-gray-200 dark:bg-dark-border">
                    <th className="border p-2"></th>
                    <th className="border p-2">Predicted: Healthy</th>
                    <th className="border p-2">Predicted: Sick</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2 font-semibold bg-gray-200 dark:bg-dark-border">Actual: Healthy</td>
                    <td className="border p-2 bg-green-100 dark:bg-green-900/30">850 (True Negative)</td>
                    <td className="border p-2 bg-red-100 dark:bg-red-900/30">50 (False Positive)</td>
                  </tr>
                  <tr>
                    <td className="border p-2 font-semibold bg-gray-200 dark:bg-dark-border">Actual: Sick</td>
                    <td className="border p-2 bg-red-100 dark:bg-red-900/30">30 (False Negative) ⚠️</td>
                    <td className="border p-2 bg-green-100 dark:bg-green-900/30">70 (True Positive)</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                ⚠️ 30 false negatives = 30 sick people told they're healthy. This is dangerous!
              </p>
            </div>
          </div>
        ),
      },
      {
        id: 3,
        title: 'Cross-Validation - Testing Robustness',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Testing on one dataset can be misleading. Cross-validation tests on multiple subsets.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="font-semibold text-blue-900 dark:text-blue-300 mb-3">5-Fold Cross-Validation</p>
              <p className="text-sm text-blue-800 dark:text-blue-400 mb-3">
                Split data into 5 parts. Train on 4, test on 1. Repeat 5 times.
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 1</div>
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 2</div>
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 3</div>
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 4</div>
                  <div className="w-16 h-8 bg-red-200 dark:bg-red-800 rounded text-center flex items-center justify-center">Test</div>
                  <span className="text-blue-800 dark:text-blue-400">→ Accuracy: 92%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 1</div>
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 2</div>
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 3</div>
                  <div className="w-16 h-8 bg-red-200 dark:bg-red-800 rounded text-center flex items-center justify-center">Test</div>
                  <div className="w-16 h-8 bg-green-200 dark:bg-green-800 rounded text-center flex items-center justify-center">Fold 5</div>
                  <span className="text-blue-800 dark:text-blue-400">→ Accuracy: 94%</span>
                </div>
                <p className="text-blue-800 dark:text-blue-400 mt-2">
                  Average all 5 results = 93% ± 1.5% (more reliable than single test)
                </p>
              </div>
            </div>
          </div>
        ),
      },
    ],
  },
  neural: {
    overview: `Neural networks mimic how the human brain works—interconnected neurons process information. They excel at recognizing patterns in complex data like images, speech, and text.`,
    realWorldExample: `Google Photos recognizes faces in your photos. Siri understands your voice commands. ChatGPT generates human-like text. All powered by neural networks.`,
    lessons: [
      {
        id: 1,
        title: 'How Neural Networks Work',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              A neural network has layers of interconnected nodes (neurons). Each connection has a weight that gets adjusted during training.
            </p>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 rounded-lg">
              <p className="font-semibold mb-3">Simple Example: Recognizing Handwritten Digits</p>
              <div className="space-y-3 text-sm">
                <div className="bg-white dark:bg-dark-surface p-3 rounded">
                  <p className="font-semibold mb-1">Input Layer (784 neurons)</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Each pixel of a 28×28 image = one neuron. Pixel brightness = input value.
                  </p>
                </div>
                <div className="text-center">↓</div>
                <div className="bg-white dark:bg-dark-surface p-3 rounded">
                  <p className="font-semibold mb-1">Hidden Layer (128 neurons)</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Detects patterns: curves, lines, intersections. Each neuron "sees" different features.
                  </p>
                </div>
                <div className="text-center">↓</div>
                <div className="bg-white dark:bg-dark-surface p-3 rounded">
                  <p className="font-semibold mb-1">Output Layer (10 neurons)</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    One neuron for each digit (0-9). Highest value = predicted digit.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Training:</strong> Show thousands of labeled images. Network adjusts weights to minimize errors. 
              Eventually learns: "This pattern of pixels = digit 7"
            </p>
          </div>
        ),
      },
      {
        id: 2,
        title: 'Deep Learning - Multiple Hidden Layers',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Deep learning uses many hidden layers. Each layer learns increasingly complex features.
            </p>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-500">
              <p className="font-semibold text-green-900 dark:text-green-300 mb-3">Example: Recognizing a Cat</p>
              <div className="space-y-2 text-sm">
                <div className="bg-white dark:bg-dark-surface p-2 rounded">
                  <strong>Layer 1:</strong> Detects edges (horizontal, vertical, diagonal lines)
                </div>
                <div className="bg-white dark:bg-dark-surface p-2 rounded">
                  <strong>Layer 2:</strong> Combines edges into shapes (circles, triangles)
                </div>
                <div className="bg-white dark:bg-dark-surface p-2 rounded">
                  <strong>Layer 3:</strong> Recognizes parts (ears, eyes, nose)
                </div>
                <div className="bg-white dark:bg-dark-surface p-2 rounded">
                  <strong>Layer 4:</strong> Combines parts → "This is a cat!"
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Real use:</strong> Self-driving cars use deep learning. Layer 1 sees pixels, 
              final layers recognize "pedestrian crossing street" and trigger braking.
            </p>
          </div>
        ),
      },
      {
        id: 3,
        title: 'Convolutional Neural Networks (CNNs)',
        type: 'text',
        content: (
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              CNNs are specialized for images. They use "filters" that scan across images to detect features.
            </p>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <p className="font-semibold text-purple-900 dark:text-purple-300 mb-3">How CNNs Work:</p>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold mb-1">1. Convolution Layer</p>
                  <p className="text-purple-800 dark:text-purple-400">
                    Small filters (3×3 pixels) slide across image, detecting features like edges.
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-1">2. Pooling Layer</p>
                  <p className="text-purple-800 dark:text-purple-400">
                    Reduces image size, keeping only important features. Makes computation faster.
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-1">3. Fully Connected Layer</p>
                  <p className="text-purple-800 dark:text-purple-400">
                    Final layers make the decision: "This image is a cat" or "This is a dog"
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded">
              <p className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Real Applications:</p>
              <ul className="text-sm text-yellow-800 dark:text-yellow-400 space-y-1">
                <li>• Medical imaging: Detecting tumors in X-rays</li>
                <li>• Autonomous vehicles: Recognizing traffic signs and pedestrians</li>
                <li>• Social media: Auto-tagging people in photos</li>
              </ul>
            </div>
          </div>
        ),
      },
    ],
  },
  applications: {
    overview: `Machine Learning is transforming industries. From healthcare to finance to entertainment, ML solves real problems and creates value.`,
    realWorldExample: `Netflix saves $1 billion per year by using ML to recommend content, reducing churn. Amazon's recommendation engine drives 35% of sales.`,
    lessons: [
      {
        id: 1,
        title: 'Healthcare - Saving Lives with AI',
        type: 'text',
        content: (
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border-l-4 border-red-500">
              <p className="font-semibold text-red-900 dark:text-red-300 mb-3">Cancer Detection</p>
              <p className="text-sm text-red-800 dark:text-red-400 mb-3">
                Google's DeepMind developed an AI that detects breast cancer from mammograms with 94.5% accuracy, 
                outperforming human radiologists.
              </p>
              <p className="text-xs text-red-700 dark:text-red-500">
                <strong>Impact:</strong> Earlier detection = higher survival rates. AI can analyze thousands of scans 
                in minutes, catching what humans might miss.
              </p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
              <p className="font-semibold text-blue-900 dark:text-blue-300 mb-3">Drug Discovery</p>
              <p className="text-sm text-blue-800 dark:text-blue-400">
                Traditional drug development takes 10-15 years. ML models predict which molecules might work, 
                reducing time and cost. Moderna used AI to accelerate COVID-19 vaccine development.
              </p>
            </div>
          </div>
        ),
      },
      {
        id: 2,
        title: 'Finance - Fraud Detection & Trading',
        type: 'text',
        content: (
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <p className="font-bold text-green-900 dark:text-green-300 mb-2">Fraud Detection</p>
                <p className="text-sm text-green-800 dark:text-green-400 mb-2">
                  Banks analyze millions of transactions per second. ML models flag suspicious patterns in real-time.
                </p>
                <p className="text-xs text-green-700 dark:text-green-500">
                  <strong>Example:</strong> Your card used in NYC at 2pm, then in London at 2:30pm. 
                  ML instantly flags this as impossible → blocks transaction.
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <p className="font-bold text-purple-900 dark:text-purple-300 mb-2">Algorithmic Trading</p>
                <p className="text-sm text-purple-800 dark:text-purple-400 mb-2">
                  Hedge funds use ML to predict stock prices, execute trades in milliseconds.
                </p>
                <p className="text-xs text-purple-700 dark:text-purple-500">
                  <strong>Impact:</strong> 70% of stock market trades are now algorithm-driven. 
                  ML finds patterns humans can't see.
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: 3,
        title: 'E-Commerce - Personalization at Scale',
        type: 'text',
        content: (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 rounded-lg">
              <p className="font-semibold mb-3">Amazon's Recommendation Engine</p>
              <p className="text-sm mb-3">
                When you browse Amazon, ML analyzes:
              </p>
              <ul className="text-sm space-y-1 list-disc list-inside mb-3">
                <li>Your purchase history</li>
                <li>Items you viewed but didn't buy</li>
                <li>Similar customers' behavior</li>
                <li>Product descriptions and reviews</li>
              </ul>
              <p className="text-sm">
                <strong>Result:</strong> "Customers who bought this also bought..." drives 35% of Amazon's revenue. 
                That's billions in sales from ML recommendations!
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
              <p className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Netflix</p>
              <p className="text-sm text-yellow-800 dark:text-yellow-400">
                Netflix's recommendation system saves $1 billion annually by reducing customer churn. 
                ML predicts what you'll watch next, keeping you subscribed.
              </p>
            </div>
          </div>
        ),
      },
      {
        id: 4,
        title: 'Natural Language Processing - Understanding Human Language',
        type: 'text',
        content: (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="font-bold text-blue-900 dark:text-blue-300 mb-2">ChatGPT & Language Models</p>
                <p className="text-sm text-blue-800 dark:text-blue-400">
                  Trained on billions of text examples, GPT models understand context, generate human-like responses, 
                  translate languages, and write code.
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="font-bold text-green-900 dark:text-green-300 mb-2">Voice Assistants</p>
                <p className="text-sm text-green-800 dark:text-green-400">
                  Siri, Alexa, Google Assistant use NLP to understand speech, answer questions, and control devices. 
                  They process millions of voice commands daily.
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="font-bold text-purple-900 dark:text-purple-300 mb-2">Sentiment Analysis</p>
                <p className="text-sm text-purple-800 dark:text-purple-400">
                  Companies analyze social media posts to understand customer sentiment. 
                  "This product is amazing!" → Positive. "Worst purchase ever" → Negative. 
                  Helps brands respond to issues quickly.
                </p>
              </div>
            </div>
          </div>
        ),
      },
    ],
  },
};
