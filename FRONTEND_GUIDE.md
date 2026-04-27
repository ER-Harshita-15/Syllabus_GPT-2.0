# HyDE RAG Frontend - Getting Started Guide

Welcome! 🎉 This guide will walk you through running the HyDE RAG Study Notes Generator frontend.

## 📋 Table of Contents
1. [Quick Start (2 minutes)](#quick-start-2-minutes)
2. [Detailed Setup](#detailed-setup)
3. [Running the Application](#running-the-application)
4. [Features Overview](#features-overview)
5. [Troubleshooting](#troubleshooting)

## Quick Start (2 minutes)

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

The app will open automatically at **`http://localhost:5173`** ✨

---

## Detailed Setup

### Prerequisites Checklist
- ✅ Node.js 16+ installed
- ✅ npm 7+ available
- ✅ Backend running on `http://localhost:8000`
- ✅ All backend services initialized

### Verify Prerequisites
```bash
# Check Node version (should be 16+)
node --version

# Check npm version (should be 7+)
npm --version

# Test backend connectivity
curl http://localhost:8000
```

### Installation

1. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

2. **Install packages** (first time only)
   ```bash
   npm install
   ```
   
   Installed packages include:
   - ✨ React 18.2
   - ⚡ Vite 5.0 (build tool)
   - 📘 TypeScript
   - 🌐 Axios (API client)
   - 📝 React Markdown
   - 🎨 Lucide React (icons)

3. **Verify installation**
   ```bash
   npm list
   ```

---

## Running the Application

### Development Mode (with hot reload)
```bash
npm run dev
```

**Output:**
```
VITE v5.0.0  ready in 234 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

Open `http://localhost:5173` in your browser.

### Production Build
```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

---

## Features Overview

### 🎯 Dashboard Features

#### 1️⃣ Notes Generation
- **Generate custom study notes** for any subject/chapter
- **Include Previous Year Questions (PYQ)**
- **Export as PDF** for offline reading
- **Markdown preview** in real-time

**How to use:**
```
1. Click "Notes Generation" in sidebar
2. Enter subject name (e.g., "Machine Learning")
3. Optional: Enter specific chapter
4. Toggle PYQ inclusion
5. Click "Generate Notes"
6. View in chat or export as PDF
```

#### 2️⃣ Study Plan
- **Create personalized study plans** for exams
- **Auto-calculate** study hours per subject
- **Get weekly breakdown** of topics
- **Time allocation** based on exam date

**How to use:**
```
1. Click "Study Plan" in sidebar
2. Set exam date
3. Enter subjects (comma-separated)
4. Adjust daily study hours (slider)
5. Set total study days available
6. Click "Generate Study Plan"
```

#### 3️⃣ Time Management
- **Create daily schedules** optimized for learning
- **Choose study times** (morning/afternoon/evening)
- **Select study approach** (focused vs. interleaving)
- **Get daily checklists** to track progress

**How to use:**
```
1. Click "Time Management" in sidebar
2. Set start date and exam date
3. Enter subjects
4. Choose preferred study times
5. Select study style
6. Click "Generate Time Schedule"
```

#### 4️⃣ Revision Strategy
- **Spaced repetition** schedules for long-term retention
- **Interleaving approach** for better exam prep
- **Mixed strategy** combining both methods
- **Pre-exam checklist** for final days

**How to use:**
```
1. Click "Revision Strategy" in sidebar
2. Enter subjects
3. Set exam date
4. Choose revision strategy
5. Click "Generate Revision Plan"
```

---

## Application Architecture

### Component Structure
```
App (Main Container)
├── Sidebar (Navigation)
│   ├── Notes Generation
│   ├── Study Plan
│   ├── Time Management
│   └── Revision Strategy
├── Section Forms (Dynamic)
│   ├── NotesGenerator Form
│   ├── StudyPlan Form
│   ├── TimeManagement Form
│   └── RevisionStrategy Form
└── Chatbot (Communication)
    ├── Message Display
    ├── Message Input
    └── Export Options
```

### Data Flow
```
User Input (Form/Chat)
    ↓
Section Component
    ↓
API Service (Axios)
    ↓
Backend API
    ↓
LLM Processing
    ↓
Response
    ↓
Chatbot Display (Markdown)
```

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line in input |
| `Ctrl/Cmd + K` | Focus input (future) |

---

## Customization

### Change Backend URL
Edit `src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://your-backend-url/api';
```

### Change Port
```bash
npm run dev -- --port 3000
```

### Customize Colors
Edit `src/index.css` and component `.css` files:
```css
/* Current theme */
--primary: #667eea;
--secondary: #764ba2;
```

---

## Troubleshooting

### Issue: "npm: command not found"
**Solution:** Node.js/npm not installed
```bash
# Install from https://nodejs.org
# Verify installation
node --version
npm --version
```

### Issue: "Cannot find module"
**Solution:** Dependencies not installed
```bash
cd frontend
npm install
```

### Issue: "Port 5173 already in use"
**Solution:** Change port
```bash
npm run dev -- --port 5174
```

### Issue: "CORS error from backend"
**Solution:** Backend CORS not configured
- Verify backend is running
- Check backend CORS settings in `main.py`
- Ensure `localhost:5173` is allowed

### Issue: "API request failed"
**Solution:** Backend connectivity issue
```bash
# Test backend
curl http://localhost:8000

# Check API endpoint
curl http://localhost:8000/api/notes/generate
```

### Issue: "Page is blank"
**Solution:** Check browser console for errors
1. Press `F12` to open DevTools
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Clear cache: `Ctrl+Shift+Delete`

---

## Development Workflow

### First Time Setup
```bash
# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open browser at localhost:5173
# Done! ✨
```

### Regular Development
```bash
# Start development server
npm run dev

# Edit files in src/
# Changes appear automatically (HMR)

# When done, press Ctrl+C to stop
```

### Before Deployment
```bash
# Check for TypeScript errors
npm run build

# Run linting (if configured)
npm run lint

# Test production build locally
npm run preview
```

---

## Project Structure Explained

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Chatbot/        # Chat interface
│   │   ├── Sidebar/        # Navigation
│   │   ├── NotesGenerator/ # Notes form
│   │   ├── StudyPlan/      # Study plan form
│   │   ├── TimeManagement/ # Schedule form
│   │   └── RevisionStrategy/ # Revision form
│   ├── services/
│   │   └── api.ts          # API client (Axios)
│   ├── types/
│   │   └── index.ts        # TypeScript types
│   ├── App.tsx             # Main component
│   ├── App.css             # Main styles
│   ├── index.css           # Global styles
│   └── main.tsx            # React entry point
├── index.html              # HTML template
├── vite.config.ts         # Build configuration
├── tsconfig.json          # TypeScript config
├── package.json           # Dependencies & scripts
├── README.md              # Full documentation
└── SETUP.md              # Setup instructions
```

---

## Best Practices

### ✅ DO
- Use forms for structured input
- Preview before exporting PDFs
- Keep study plans realistic
- Review generated content carefully
- Provide feedback for improvements

### ❌ DON'T
- Close browser without saving exports
- Interrupt generation unnecessarily
- Use invalid date formats
- Ignore validation errors
- Run without backend

---

## Performance Tips

1. **Clear Browser Cache** if page won't update
   - Chrome: `Ctrl+Shift+Delete`
   - Firefox: `Ctrl+Shift+Delete`

2. **Use Dev Tools** for performance analysis
   - Performance tab for load times
   - Network tab for API calls
   - Console for errors

3. **Check Backend** if slow
   - Ensure backend has enough resources
   - Check API response times
   - Monitor database performance

---

## Next Steps

1. ✅ Run the frontend (`npm run dev`)
2. 📝 Generate some study notes
3. 📋 Create a study plan for upcoming exam
4. ⏰ Generate a time management schedule
5. 🔄 Plan revision strategy
6. 📤 Export notes as PDF
7. 🎓 Start studying!

---

## Support & Help

### Getting Help
1. Check **browser console** (F12) for errors
2. Check **Network tab** for failed requests
3. Review **documentation** in README.md
4. Check **troubleshooting** section above
5. Open **GitHub issue** for bugs

### Report Issues
Include:
- Browser and version
- Error message (from console)
- Steps to reproduce
- Screenshots if helpful

---

## Quick Reference

### Commands
```bash
npm install          # Install dependencies
npm run dev         # Start dev server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Check code quality
```

### URLs
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- API Docs: `http://localhost:8000/docs` (FastAPI)

### Key Files
- Main App: `src/App.tsx`
- API Service: `src/services/api.ts`
- Types: `src/types/index.ts`
- Global Styles: `src/index.css`

---

## Happy Studying! 🎓

Now that you're set up, start generating amazing study materials! 🚀

---

**Last Updated:** April 2026
**Version:** 1.0.0
