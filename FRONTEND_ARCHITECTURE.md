# Frontend Project Architecture & File Reference

## 📊 Complete Frontend Structure

```
frontend/
│
├── 📁 src/                                    # Source code directory
│   │
│   ├── 📁 components/                        # React components
│   │   ├── 📁 Chatbot/
│   │   │   ├── Chatbot.tsx                   # Main chat interface (300+ lines)
│   │   │   └── Chatbot.css                   # Chat styles
│   │   │
│   │   ├── 📁 Sidebar/
│   │   │   ├── Sidebar.tsx                   # Navigation sidebar (80+ lines)
│   │   │   └── Sidebar.css                   # Sidebar styles
│   │   │
│   │   ├── 📁 NotesGenerator/
│   │   │   ├── NotesGenerator.tsx            # Notes form component (120+ lines)
│   │   │   └── NotesGenerator.css            # Notes form styles
│   │   │
│   │   ├── 📁 StudyPlan/
│   │   │   ├── StudyPlan.tsx                 # Study plan form (150+ lines)
│   │   │   └── StudyPlan.css                 # Study plan styles
│   │   │
│   │   ├── 📁 TimeManagement/
│   │   │   ├── TimeManagement.tsx            # Time management form (200+ lines)
│   │   │   └── TimeManagement.css            # Time management styles
│   │   │
│   │   └── 📁 RevisionStrategy/
│   │       ├── RevisionStrategy.tsx          # Revision strategy form (250+ lines)
│   │       └── RevisionStrategy.css          # Revision strategy styles
│   │
│   ├── 📁 services/
│   │   └── api.ts                            # Axios API client (90+ lines)
│   │
│   ├── 📁 types/
│   │   └── index.ts                          # TypeScript interfaces (60+ lines)
│   │
│   ├── App.tsx                               # Main component (130+ lines)
│   ├── App.css                               # Main styles
│   ├── index.css                             # Global styles (80+ lines)
│   └── main.tsx                              # React entry point (10 lines)
│
├── 📄 index.html                             # HTML template
├── 📄 vite.config.ts                         # Vite configuration
├── 📄 tsconfig.json                          # TypeScript config
├── 📄 tsconfig.node.json                     # Node TypeScript config
├── 📄 package.json                           # Dependencies & scripts
├── 📄 .gitignore                             # Git ignore rules
├── 📄 .env.example                           # Environment variables template
├── 📄 README.md                              # Complete documentation
├── 📄 SETUP.md                               # Setup instructions
└── 📄 (other config files)
```

## 🎯 Component Hierarchy

```
App
├── Sidebar (Navigation)
│   └── Section buttons
├── Section Form Container (Dynamic)
│   ├── NotesGenerator (when notes selected)
│   ├── StudyPlan (when study-plan selected)
│   ├── TimeManagement (when time-management selected)
│   └── RevisionStrategy (when revision selected)
└── Chatbot (Message display)
    ├── Messages Container
    │   ├── User Messages
    │   └── Assistant Messages (with Markdown)
    └── Input Container
        ├── Textarea
        ├── Send Button
        └── Export Button
```

## 📝 File Details

### Core Application Files

#### `src/App.tsx` (Main Component)
**Responsibility:** Root component managing state and routing
- Manages current section state
- Maintains message history
- Handles section transitions
- Routes generated content to chatbot

**Key Functions:**
- `handleSectionChange()` - Switch between sections
- `handleSendMessage()` - Process user messages
- `handleNotesGenerated()` - Handle generated notes
- `handlePlanGenerated()` - Handle study plans
- `handleScheduleGenerated()` - Handle schedules
- `handleStrategyGenerated()` - Handle revision strategies

#### `src/App.css` (Main Styles)
**Styles:**
- `.app` - Main layout container (flexbox)
- `.app-main` - Main content area
- `.section-form-container` - Form display area
- Responsive design rules

### Component Files

#### `src/components/Chatbot/Chatbot.tsx`
**Features:**
- Message display with animations
- Real-time markdown rendering
- Typing indicators
- Auto-scroll to latest message
- Responsive message layout

**Props:**
- `messages` - Array of Message objects
- `onSendMessage` - Callback for sending messages
- `currentSection` - Active section identifier

**Key Elements:**
- Message rendering with markdown
- Input textarea with keyboard shortcuts
- Send button with validation
- Export PDF button

#### `src/components/Sidebar/Sidebar.tsx`
**Features:**
- 4 navigation buttons for sections
- Icons from lucide-react
- Active section highlighting
- Helpful tips box
- Responsive mobile layout

**Props:**
- `currentSection` - Currently active section
- `onSectionChange` - Callback for section changes

#### `src/components/NotesGenerator/NotesGenerator.tsx`
**Features:**
- Subject input field
- Optional chapter input
- PYQ toggle checkbox
- API integration with notes endpoint
- PDF export functionality

**Form Fields:**
- Subject (required, text)
- Chapter (optional, text)
- Include PYQ (checkbox)

**API Calls:**
- `generateNotes()` - Generate markdown notes
- `generateAndExportPDF()` - Export as PDF

#### `src/components/StudyPlan/StudyPlan.tsx`
**Features:**
- Exam date picker
- Subjects input (comma-separated)
- Daily study hours slider (1-8h)
- Study days slider (7-90 days)
- Auto-calculated metrics

**Form Fields:**
- Exam Date (required, date picker)
- Subjects (required, text)
- Daily Hours (slider, 1-8)
- Study Days (slider, 7-90)

**Display:**
- Total study hours
- Per-subject hours
- Week-wise breakdown

#### `src/components/TimeManagement/TimeManagement.tsx`
**Features:**
- Start and exam date selection
- Subjects input
- Study time preferences (radio buttons)
- Study style selection (radio buttons)
- Detailed schedule generation

**Options:**
- Time Slots: morning, afternoon, evening, full day
- Study Style: focused, interleaving

**Output:**
- Daily schedule template
- Week-wise breakdown
- Daily checklist

#### `src/components/RevisionStrategy/RevisionStrategy.tsx`
**Features:**
- Subjects input
- Exam date picker
- Strategy selection (3 options)
- Detailed revision timeline
- Technique descriptions
- Pre-exam checklist

**Strategies:**
1. Spaced Repetition (5-phase)
2. Interleaving (mixed topics)
3. Mixed (combined approach)

### Service Files

#### `src/services/api.ts` (API Client)
**Purpose:** Centralized API communication layer

**Endpoints Implemented:**
```typescript
// Notes
generateNotes()
generateAndExportPDF()

// HyDE
generateHyDE()

// Retrieval
vectorSearch()
getContext()

// File Operations
parseTopics()
uploadFile()
```

**Configuration:**
- Base URL: `http://localhost:8000/api`
- Error handling
- File upload support
- Blob responses for PDFs

### Type Definitions

#### `src/types/index.ts`
**Interfaces:**
- `Message` - Chat message structure
- `ConversationState` - Conversation state
- `NotesGenerationRequest` - Notes request
- `StudyPlan` - Study plan structure
- `TimeManagementPlan` - Time management plan
- `RevisionPlan` - Revision plan structure

### Styling Files

#### `src/index.css` (Global Styles)
**Includes:**
- Reset styles
- Body styling
- Scrollbar customization
- Markdown content styling
- Typography rules

#### Component CSS Files
Each component has its own CSS file:
- Button styles
- Form styles
- Layout styles
- Responsive rules
- Animation definitions

## 🔄 Data Flow Diagram

```
User Input (Form/Chat)
    ↓
Component (NotesGenerator/etc)
    ↓
API Service (axios)
    ↓
Backend API
    ↓
LLM Processing (Groq/OpenAI)
    ↓
Backend Response
    ↓
API Service (success/error)
    ↓
Component Callback
    ↓
Add to Messages Array
    ↓
Chatbot Display (Markdown)
    ↓
User Sees Result
```

## 📦 Package.json Dependencies

### Production Dependencies
```json
{
  "react": "^18.2.0",          // UI library
  "react-dom": "^18.2.0",      // React DOM rendering
  "axios": "^1.6.0",           // HTTP client
  "lucide-react": "^0.294.0",  // Icon library
  "markdown-it": "^13.0.1",    // Markdown parser
  "react-markdown": "^9.0.0"   // Markdown component
}
```

### Development Dependencies
```json
{
  "@types/react": "^18.2.0",
  "@types/react-dom": "^18.2.0",
  "@vitejs/plugin-react": "^4.2.0",
  "typescript": "^5.2.0",
  "vite": "^5.0.0"
}
```

## 🎯 Component State Management

### App.tsx State
```typescript
const [section, setSSection] = 'notes'           // Current section
const [messages, setMessages] = []               // Chat messages
const [showSectionForm, setShowSectionForm] = true // Form visibility
```

### Component Local State Examples

**NotesGenerator:**
```typescript
const [subject, setSubject] = ''
const [chapter, setChapter] = ''
const [includePYQ, setIncludePYQ] = true
const [loading, setLoading] = false
const [error, setError] = ''
```

**StudyPlan:**
```typescript
const [examDate, setExamDate] = ''
const [subjects, setSubjects] = ''
const [hoursPerDay, setHoursPerDay] = 2
const [studyDays, setStudyDays] = 30
```

## 🎨 Styling Architecture

### Color Scheme
```css
Primary Gradient: #667eea → #764ba2 (Purple to Violet)
Background: #f5f5f5 (Light Gray)
Text Primary: #333
Text Secondary: #666
Borders: #e0e0e0
```

### Responsive Breakpoints
```css
Desktop: 1024px+
Tablet: 768px - 1023px
Mobile: <768px
```

### Animation Timings
```css
Transitions: 0.3s ease
Animations: slideIn (0.3s), spin (1s)
```

## 🚀 Build & Deployment

### Development Server
```bash
npm run dev
```
- Hot Module Replacement (HMR)
- Port 5173
- Automatic browser open

### Production Build
```bash
npm run build
```
- Optimization: tree-shaking, code splitting
- Output: `dist/` folder
- Bundle size: ~150KB (gzipped)

### Preview
```bash
npm run preview
```
- Local preview of production build

## 📊 Code Statistics

| Metric | Value |
|--------|-------|
| Total Components | 7 |
| Total Lines of Code | ~2000+ |
| CSS Files | 8 |
| TypeScript Files | 10 |
| Total Dependencies | 6 |
| Dev Dependencies | 6 |
| Responsive Breakpoints | 3 |

## ✅ Feature Checklist

- ✅ Notes generation with markdown
- ✅ Study plan creation
- ✅ Time management scheduling
- ✅ Revision strategy planning
- ✅ Chat interface
- ✅ PDF export
- ✅ Real-time markdown rendering
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design
- ✅ API integration
- ✅ Type safety (TypeScript)
- ✅ Animation & transitions
- ✅ Accessible design

## 🔗 Backend API Integration Points

| Component | Endpoint | Method |
|-----------|----------|--------|
| NotesGenerator | `/notes/generate` | POST |
| NotesGenerator | `/notes/generate-and-export/pdf` | POST |
| - | `/hyde/generate` | POST |
| - | `/retrieve/query` | POST |
| - | `/retrieve/context` | POST |
| - | `/upload` | POST |
| - | `/parse/topics` | POST |

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Complete feature documentation |
| SETUP.md | Detailed setup instructions |
| FRONTEND_GUIDE.md | User-friendly getting started |
| FRONTEND_SUMMARY.md | Project overview and summary |
| This file | Architecture reference |

## 🎓 Learning Path for New Developers

1. **Start with App.tsx** - Understand main component structure
2. **Review Chatbot.tsx** - Learn component composition
3. **Study each section component** - Understand form patterns
4. **Check api.ts** - Learn API integration
5. **Review types/index.ts** - Understand data structures
6. **Explore CSS files** - Learn styling approach

## 🔍 Quick Navigation

### To understand:
- **Architecture** → App.tsx
- **Chat Interface** → Chatbot.tsx
- **Forms** → Any section component
- **API Calls** → api.ts
- **Styling** → component.css files
- **Types** → types/index.ts

### To modify:
- **Colors** → index.css & component.css
- **API URL** → services/api.ts
- **Form Fields** → Component tsx files
- **Messages** → App.tsx
- **Icons** → Sidebar.tsx

## 🚀 Optimization Tips

1. Use React DevTools to find slow renders
2. Check Network tab for large API responses
3. Use Chrome DevTools Performance tab
4. Enable source maps for debugging
5. Use lazy loading for large components

---

This comprehensive architecture provides a solid foundation for extending and maintaining the HyDE RAG frontend application! 🎉
