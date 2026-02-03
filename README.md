# AI Foundry

An interactive learning platform that teaches Machine Learning and Data Analytics through visualizations, hands-on examples, and real-world scenarios.

## 🚀 Features

- **Interactive Learning Modules** - Step-by-step lessons on ML concepts (regression, classification, clustering, neural networks, etc.) with real-world examples
- **Interactive Visualizations** - Manipulate parameters and see ML algorithms work in real-time
- **Code Playground** - Write and test ML code with syntax highlighting (Monaco Editor) and simulated execution
- **Data Explorer** - Upload CSV files, visualize data with interactive charts, and perform statistical analysis
- **Progress Tracking** - Track your learning journey with local storage
- **Dark Mode** - Beautiful dark theme support
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop

## 🛠️ Tech Stack

- **React 19+** - UI library
- **React Router** - Navigation
- **TailwindCSS** - Styling with custom teal/orange theme
- **Recharts** - Data visualizations
- **Monaco Editor** - Code playground with syntax highlighting
- **Lucide React** - Modern icon library
- **PapaParse** - CSV file parsing

## 📁 Project Structure

```
src/
 ├─ components/
 │   ├─ layout/          # Layout components (Navbar, Footer, Layout)
 │   ├─ features/        # Feature components (LinearRegressionViz, etc.)
 │   └─ ui/              # Reusable UI components
 ├─ pages/               # Page components
 │   ├─ Home.js          # Landing page
 │   ├─ Modules.js        # Modules listing
 │   ├─ ModuleDetail.js  # Individual module page
 │   ├─ Playground.js    # Code playground
 │   └─ DataExplorer.js  # Dataset explorer
 ├─ contexts/            # React contexts
 │   ├─ ThemeContext.js  # Theme management
 │   └─ ProgressContext.js # Progress tracking
 ├─ utils/               # Utility functions and constants
 ├─ hooks/               # Custom React hooks
 └─ assets/              # Images, icons, etc.
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

```bash
npm run build
```

Builds the app for production to the `build` folder.

## 📚 Learning Modules

1. **Introduction to ML** - Fundamentals, types of learning, applications
2. **Data Preprocessing & Visualization** - Data cleaning, transformation, visualization
3. **Supervised Learning** - Regression and classification algorithms
4. **Unsupervised Learning** - Clustering and dimensionality reduction
5. **Model Evaluation & Metrics** - Performance measurement and improvement
6. **Neural Networks Basics** - Introduction to deep learning
7. **Real-World Applications** - ML across different industries

## 🎨 Design Features

- Modern, clean, professional UI/UX
- Custom color palette (teal/orange for a unique tech feel)
- Smooth animations and transitions
- Accessible (WCAG compliant)
- Fully responsive

## 🌐 Deployment

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://Gathaa.github.io/ai-foundry",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Deploy: `npm run deploy`

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `build` folder to [Netlify](https://www.netlify.com/)
3. Or connect your GitHub repository for continuous deployment

## 📝 License

This project is open source and available under the MIT License.

---

Built with ❤️ by [Aimen Guedhami](https://github.com/Gathaa)
