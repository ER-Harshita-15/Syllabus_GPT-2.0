# HyDE RAG Frontend

Modern, responsive React-based frontend for the HyDE RAG Study Notes Generator. This application provides an intuitive chatbot interface for generating personalized study materials, study plans, time management schedules, and revision strategies.

## 🎯 Features

### 📚 Notes Generation
- Generate customized study notes for any subject or chapter
- Filter by topic or focus area
- Include Previous Year Questions (PYQ)
- Export notes as PDF

### 📋 Study Plan
- Create personalized study plans for upcoming exams
- Allocate time per subject based on available study days
- Weekly breakdown of study schedule
- Tips and strategies for effective learning

### ⏱️ Time Management
- Create optimized daily study schedules
- Choose preferred study times (morning, afternoon, evening)
- Select study style (focused learning or interleaving)
- Weekly and daily checklists

### 🔄 Revision Strategy
- Spaced repetition schedules
- Interleaving strategies
- Mixed approach combinations
- Effective revision techniques
- Pre-exam checklist

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Backend running on `http://localhost:8000`

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Chatbot/           # Main chat interface
│   │   ├── Sidebar/           # Navigation sidebar
│   │   ├── NotesGenerator/    # Notes generation forms
│   │   ├── StudyPlan/         # Study plan generation
│   │   ├── TimeManagement/    # Time management scheduler
│   │   └── RevisionStrategy/  # Revision strategy generator
│   ├── services/
│   │   └── api.ts             # API integration layer
│   ├── types/
│   │   └── index.ts           # TypeScript type definitions
│   ├── App.tsx                # Main App component
│   ├── App.css                # Main styles
│   ├── index.css              # Global styles
│   └── main.tsx               # React DOM entry point
├── index.html                 # HTML template
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🔌 Backend Integration

The frontend connects to the FastAPI backend with the following endpoints:

### Notes Generation
- `POST /api/notes/generate` - Generate markdown notes
- `POST /api/notes/generate-and-export/pdf` - Generate and export as PDF

### Retrieval & RAG
- `POST /api/retrieve/query` - Vector search in knowledge base
- `POST /api/retrieve/context` - Get context for syllabus text

### HyDE Generation
- `POST /api/hyde/generate` - Generate HyDE document

### File Operations
- `POST /api/upload` - Upload files
- `POST /api/parse/topics` - Parse topics from files

## 🎨 Styling

The application uses:
- **CSS3** for styling with modern features (gradients, flexbox)
- **Custom CSS** for each component
- **Responsive Design** for mobile and desktop
- **Gradient Theme**: Purple (#667eea) to Violet (#764ba2)

## 📦 Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔧 Configuration

### CORS
The backend CORS is configured to allow:
- Origin: `http://localhost:5173`
- Methods: All
- Headers: All

To change the backend URL, modify `src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://localhost:8000/api';
```

## 📱 Responsive Design

- **Desktop**: Full layout with sidebar + chatbot
- **Tablet**: Adjusted spacing and component sizes
- **Mobile**: Stacked layout with collapsible sidebar

## 🚀 Future Enhancements

- [ ] User authentication & profiles
- [ ] Study progress tracking
- [ ] Performance analytics
- [ ] Integration with calendar
- [ ] Voice-based interaction
- [ ] Offline mode with sync
- [ ] Mobile app (React Native)
- [ ] Dark mode theme
- [ ] Collaborative study plans

## 📝 License

Same license as the main project (HyDE RAG)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a pull request.

## 📞 Support

For issues or questions, please open an issue in the main repository.
