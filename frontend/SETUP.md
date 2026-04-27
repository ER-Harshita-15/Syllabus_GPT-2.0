# Frontend Setup Guide

This guide will help you set up and run the HyDE RAG Frontend.

## Prerequisites

Before starting, ensure you have:
- **Node.js** 16.0 or higher
- **npm** 7.0 or higher (comes with Node.js)
- Backend server running on `http://localhost:8000`

Check versions:
```bash
node --version
npm --version
```

## Installation Steps

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages including:
- React 18.2
- Vite 5.0
- TypeScript
- Axios
- React Markdown
- Lucide React (icons)

### 3. Start Development Server
```bash
npm run dev
```

The application will automatically open at `http://localhost:5173`

## Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linting (if configured)
npm run lint
```

## Project Structure

```
frontend/
├── src/
│   ├── components/           # React components
│   │   ├── Chatbot/         # Main chat interface
│   │   ├── Sidebar/         # Navigation sidebar
│   │   ├── NotesGenerator/  # Notes generation form
│   │   ├── StudyPlan/       # Study plan form
│   │   ├── TimeManagement/  # Time scheduling form
│   │   └── RevisionStrategy/ # Revision planning form
│   ├── services/
│   │   └── api.ts           # Axios API client
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces
│   ├── App.tsx              # Main app component
│   ├── App.css              # App styles
│   ├── index.css            # Global styles
│   └── main.tsx             # Entry point
├── index.html               # HTML template
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies
└── README.md               # Full documentation
```

## Backend Configuration

The frontend expects the backend to be running at `http://localhost:8000`.

If your backend is on a different host/port, update the API URL in `src/services/api.ts`:

```typescript
const API_BASE_URL = 'http://YOUR_BACKEND_URL/api';
```

## Key Features

### 1. Notes Generation
- Generate study notes for any subject/chapter
- Include Previous Year Questions (PYQ)
- Export as PDF
- Markdown preview in chat

### 2. Study Plan
- Create personalized study plans
- Allocate study time per subject
- Get weekly breakdown
- Helpful study tips

### 3. Time Management
- Create daily study schedules
- Choose preferred study times
- Select study approach (focused/interleaving)
- Daily checklists

### 4. Revision Strategy
- Spaced repetition planning
- Interleaving approach
- Mixed strategy option
- Pre-exam checklist

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### "Cannot find module" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Backend connection refused
- Ensure backend is running: `python main.py` from backend directory
- Check backend port is 8000
- Check firewall settings

### Port 5173 already in use
```bash
# Use a different port
npm run dev -- --port 5174
```

### TypeScript errors
```bash
# Build and check types
npm run build
```

## Development Tips

1. **Hot Module Replacement (HMR)**: Changes automatically reload
2. **DevTools**: React Developer Tools browser extension recommended
3. **Console**: Check browser console for errors/warnings
4. **Network**: Check Network tab to see API calls

## Production Build

```bash
# Create optimized production build
npm run build

# Output goes to 'dist' folder
# Deploy 'dist' folder to your hosting service
```

## Common Issues

### CORS Errors
- Backend CORS configured for `http://localhost:5173`
- For production, update backend CORS settings
- See backend `main.py` for CORS configuration

### API Timeout
- Check if backend is running
- Check network connection
- Check API response in Network tab

### PDF Export Issues
- Ensure PDF export endpoint is working
- Check file permissions
- Browser might be blocking download

## Next Steps

1. Start the backend server
2. Run `npm run dev`
3. Explore different sections
4. Generate sample content
5. Review generated plans/notes

## Support

For issues:
1. Check browser console for errors
2. Check network requests in DevTools
3. Review backend logs
4. Open an issue on GitHub

## Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Axios Documentation](https://axios-http.com)

---

Happy studying! 📚🚀
