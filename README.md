# GitHub Profile Enhancer (GPE)

A modern, full-stack application that analyzes GitHub profiles, generates professional READMEs, and creates portfolio websites—all powered by GitHub's public API.

![React](https://img.shields.io/badge/React-19.2.4-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![Vite](https://img.shields.io/badge/Build-Vite-purple?logo=vite)
![Tailwind](https://img.shields.io/badge/CSS-Tailwind-38B2AC?logo=tailwindcss)

---

## 🚀 Features

### GitHub Profile Analysis
- **Deep Profile Audit**: Analyze any public GitHub profile to extract enriched insights
- **User Statistics**: Display repo count, contribution metrics, languages, and activity patterns
- **Visual Card Display**: Beautiful glass-morphism design for profile metrics

### README Generator
- **Interactive Editor**: Live markdown editor with real-time GitHub-styled preview
- **Template System**: Pre-built README templates for quick generation
- **Copy & Export**: One-click clipboard copy and easy HTML export

### Portfolio Generator
- **Auto-Generated HTML**: Transform GitHub profile data into a stunning portfolio website
- **Responsive Design**: Mobile-optimized portfolio templates
- **Download Ready**: Export as standalone HTML files

### Performance Optimizations
- **21.2% Bundle Reduction**: Optimized JavaScript through intelligent code splitting
- **Route-Level Code Splitting**: Lazy-loaded pages and deferred markdown vendor
- **Dark/Light Mode**: Seamless theme switching with CSS variables

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 19.2.4 with React Router DOM 7.14.0
- **Build Tool**: Vite 8.0.5 with Rollup configuration for optimal chunking
- **Styling**: Tailwind CSS 3.4.17 with custom CSS variables
- **Icons**: Lucide React 1.7.0 (tree-shaken with deep imports)
- **Markdown**: React-markdown 10.1.0 + remark-gfm 4.0.1
- **HTTP Client**: Axios 1.14.0
- **Utilities**: clsx 2.1.1 for class composition

### Backend
- **Runtime**: Node.js with ES Modules
- **Framework**: Express 4.21.2
- **API Client**: Axios 1.9.0
- **Security**: Helmet 8.1.0, CORS 2.8.5
- **Logging**: Morgan 1.10.0
- **Environment**: dotenv 16.4.7
- **Dev Server**: Nodemon 3.1.9

---

## 📋 Prerequisites

- **Node.js**: v18 or higher
- **npm**: v9 or higher
- **Git**: For cloning and version control
- **GitHub API Access**: Public API (no token required for basic usage)

---

## 📦 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd github-profile-enhancer
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Configure environment variables (edit .env as needed)
# PORT=5000
# NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Create environment file (if needed)
cp .env.example .env

# Configure API endpoint (edit .env if backend runs on different port)
# VITE_API_URL=http://localhost:5000
```

---

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Start Frontend Dev Server:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173 or http://<your-ip>:5173
```

Then open `http://localhost:5173` in your browser.

### Production Build

**Build Frontend:**
```bash
cd frontend
npm run build
# Generates optimized bundle in dist/
```

**Start Backend (Production):**
```bash
cd backend
npm start
```

---

## 📊 Bundle Analysis

The application uses Vite's intelligent code splitting strategy:

```bash
cd frontend
npm run build:analyze
# Generates bundle-report.html with detailed visualization
```

### Optimization Metrics
- **Total JavaScript**: 466.7 KB (down from 591.4 KB, 21.2% reduction)
- **Main Vendor**: 36.43 KB (gzip: 14.43 KB)
- **React Vendor**: 307.50 KB (gzip: 95.73 KB)
- **Router Vendor**: 40.68 KB (gzip: 14.41 KB) - separately cacheable
- **Markdown Vendor**: 42.29 KB (gzip: 12.83 KB) - lazy-loaded on README route
- **CSS Bundle**: 39.75 KB (gzip: 7.35 KB) with comprehensive design tokens

### Key Optimizations Applied
- ✅ Lazy route loading for HomePage, AnalyzerPage, ReadmeGeneratorPage, PortfolioGeneratorPage
- ✅ Manual chunk splitting: react-vendor, router-vendor, markdown-vendor, icons-vendor
- ✅ Deep imports for Lucide icons (per-icon tree-shaking)
- ✅ Route preload guards preventing unnecessary bundle fetches
- ✅ Markdown imports deferred until README route navigation
- ✅ CSS custom variables for theme consistency without runtime overhead

---

## 📁 Project Structure

```
github-profile-enhancer/
├── frontend/
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   │   ├── GlassCard.jsx
│   │   │   ├── MarkdownEditor.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PreviewPanel.jsx
│   │   │   └── ... (8 more components)
│   │   ├── pages/                # Route page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── AnalyzerPage.jsx
│   │   │   ├── ReadmeGeneratorPage.jsx
│   │   │   └── PortfolioGeneratorPage.jsx
│   │   ├── hooks/                # Custom React hooks
│   │   │   ├── useGitHubProfile.js
│   │   │   ├── useLocalStorage.js
│   │   │   └── useTheme.js
│   │   ├── utils/                # Utility functions
│   │   │   ├── api.js            # HTTP client configuration
│   │   │   ├── analyzer.js       # Profile analysis logic
│   │   │   ├── portfolio.js      # Portfolio HTML generation
│   │   │   ├── readmeTemplates.js
│   │   │   ├── routePreload.js   # Route preloading system
│   │   │   └── constants.js
│   │   ├── App.jsx               # Root component
│   │   ├── index.css             # Global styles with design tokens
│   │   └── main.jsx              # Entry point
│   ├── vite.config.js            # Build configuration with chunk splitting
│   ├── tailwind.config.js        # Tailwind CSS configuration
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/               # Configuration modules
│   │   │   ├── env.js
│   │   │   └── githubClient.js
│   │   ├── controllers/          # Request handlers
│   │   │   └── analyzerController.js
│   │   ├── routes/               # API route definitions
│   │   │   ├── analyzerRoutes.js
│   │   │   └── index.js
│   │   ├── services/             # Business logic
│   │   │   ├── analyzerService.js
│   │   │   └── githubService.js
│   │   ├── middleware/           # Express middleware
│   │   │   └── errorHandler.js
│   │   ├── models/               # Data models
│   │   │   └── analysisResult.js
│   │   ├── utils/                # Utilities
│   │   │   └── httpError.js
│   │   ├── app.js                # Express app configuration
│   │   └── server.js             # Server entry point
│   └── package.json
│
└── README.md (this file)
```

---

## 🔌 API Endpoints

All endpoints return JSON responses.

### Health Check
```http
GET /api/health
```
**Response**: `{ status: "ok" }`

### Analyze GitHub Profile
```http
POST /api/github/analyze/:username
```
**Parameters**:
- `:username` (string) - GitHub username

**Response**:
```json
{
  "username": "torvalds",
  "avatar": "https://...",
  "bio": "...",
  "repos": [],
  "languages": {},
  "stats": {
    "publicRepos": 42,
    "followers": 100000
  }
}
```

---

## 🎨 Design System

The application uses a comprehensive CSS variable-based design system in `frontend/src/index.css`:

### Color Tokens
```css
--primary: #06b6d4          /* Cyan accent */
--secondary: #8b5cf6         /* Violet */
--bg-app: rgb(15 23 42)     /* Slate-900 */
--panel-bg: rgb(30 41 59)   /* Slate-800 -->
```

### Component Classes
- `.surface-panel` - Card containers with glass morphism
- `.button-primary` - Main call-to-action buttons
- `.button-ghost` - Secondary action buttons
- `.input-field` - Form input styling with focus ring
- `.tag-chip` - Badge and label styling

---

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
GITHUB_API_URL=https://api.github.com
```

### Frontend (.env or .env.local)
```env
VITE_API_URL=http://localhost:5000
```

---

## 📈 Performance Features

### Frontend Optimizations
- **Code Splitting**: Routes lazy-loaded, vendor chunks separated
- **Asset Optimization**: Images and fonts optimized, CSS purged
- **Caching Strategy**: Router vendor independently cacheable
- **Route Preloading**: Intelligent preload on route hover with guard list
- **CSS Variables**: Theme switching without JavaScript runtime cost

### Backend Optimizations
- **CORS Configuration**: Restricted to verified origins
- **Security Headers**: Helmet.js protecting against common vulnerabilities
- **Request Logging**: Morgan middleware for monitoring
- **Error Handling**: Centralized middleware with graceful error messages

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** changes: `git commit -m 'Add amazing feature'`
4. **Push** to branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Code Standards
- Use ES6+ syntax with proper async/await
- Follow existing code style (ESLint configured)
- Add comments for complex logic
- Test changes before submitting PR

---

## 🐛 Troubleshooting

### Port Already in Use (EADDRINUSE)
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port in backend/.env
PORT=5001
```

### CORS Errors
- Ensure `VITE_API_URL` matches backend URL
- Check backend CORS configuration in `src/app.js`
- Verify frontend and backend are running simultaneously

### Bundle Size Issues
```bash
cd frontend
npm run build:analyze
# Review bundle-report.html for large dependencies
```

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author & Support

Created as a full-stack learning project showcasing React, Express, and modern web development practices.

For questions or issues:
1. Check existing GitHub issues
2. Review the [conversation history](#) for troubleshooting
3. Submit a new issue with detailed description

---

## 🙏 Acknowledgments

- **GitHub API**: For providing public profile data
- **React Community**: For excellent documentation
- **Tailwind CSS**: For utility-first styling framework
- **Vite Community**: For blazing-fast build tool

---

**Last Updated**: April 2026 | **Status**: Production Ready ✅
