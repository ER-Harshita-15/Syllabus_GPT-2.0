import React, { useState, useCallback } from 'react';
import './App.css';
import Chatbot from './components/Chatbot/Chatbot';
import Sidebar from './components/Sidebar/Sidebar';
import NotesGenerator from './components/NotesGenerator/NotesGenerator';
import StudyPlan from './components/StudyPlan/StudyPlan';
import TimeManagement from './components/TimeManagement/TimeManagement';
import RevisionStrategy from './components/RevisionStrategy/RevisionStrategy';
import { Message } from './types';

function App() {
  const [section, setSection] = useState<'notes' | 'study-plan' | 'time-management' | 'revision'>('notes');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome to HyDE RAG Study Notes Generator! 👋\n\nI can help you with:\n- **📚 Notes Generation**: Create customized study notes for any chapter or subject\n- **📋 Study Plans**: Get personalized study schedules for upcoming exams\n- **⏱️ Time Management**: Plan how to cover subjects within limited days\n- **🔄 Revision Strategies**: Learn effective revision techniques\n\nSelect a section from the sidebar to get started!',
      timestamp: new Date(),
      section: 'notes',
    },
  ]);
  const [showSectionForm, setShowSectionForm] = useState(true);

  const handleSectionChange = useCallback((newSection: typeof section) => {
    setSection(newSection);
    setShowSectionForm(true);
    
    // Add context message when switching sections
    const sectionMessages = {
      'notes': 'Let\'s generate study notes! Fill in the form on the left to get started, or describe what notes you need in the chat.',
      'study-plan': 'I\'ll help you create a personalized study plan. Use the form to set your exam date and available study time.',
      'time-management': 'Let\'s optimize your study schedule. Fill in your exam date and preferred study times to get a detailed schedule.',
      'revision': 'I\'ll help you plan the perfect revision strategy. Select your approach and let\'s create a custom revision timeline.',
    };

    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'assistant',
      content: sectionMessages[newSection],
      timestamp: new Date(),
      section: newSection,
    }]);
  }, []);

  const handleSendMessage = useCallback((message: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
      section,
    };

    setMessages(prev => [...prev, userMessage]);

    // Generate context-aware responses based on section
    let responseText = '';
    
    if (section === 'notes') {
      responseText = `I'll generate notes for: "${message}"\n\nTip: Use the Notes Generator form on the left to specify the subject, chapter, and whether to include previous year questions for better results!`;
    } else if (section === 'study-plan') {
      responseText = `Great! I'll create a study plan for: "${message}"\n\nFill in the Study Plan form with your exam date and available study time to get a personalized plan.`;
    } else if (section === 'time-management') {
      responseText = `Understood! For: "${message}"\n\nUse the Time Management form to set your start date, exam date, and preferred study times for an optimized schedule.`;
    } else if (section === 'revision') {
      responseText = `Perfect! For: "${message}"\n\nUse the Revision Strategy form to select your preferred revision approach and get a detailed timeline.`;
    }

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText,
      timestamp: new Date(),
      section,
    };
    
    setMessages(prev => [...prev, assistantMessage]);
  }, [section]);

  const handleNotesGenerated = useCallback((notes: string) => {
    const assistantMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: notes,
      timestamp: new Date(),
      section: 'notes',
    };
    setMessages(prev => [...prev, assistantMessage]);
  }, []);

  const handlePlanGenerated = useCallback((plan: string) => {
    const assistantMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: plan,
      timestamp: new Date(),
      section: 'study-plan',
    };
    setMessages(prev => [...prev, assistantMessage]);
  }, []);

  const handleScheduleGenerated = useCallback((schedule: string) => {
    const assistantMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: schedule,
      timestamp: new Date(),
      section: 'time-management',
    };
    setMessages(prev => [...prev, assistantMessage]);
  }, []);

  const handleStrategyGenerated = useCallback((strategy: string) => {
    const assistantMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: strategy,
      timestamp: new Date(),
      section: 'revision',
    };
    setMessages(prev => [...prev, assistantMessage]);
  }, []);

  return (
    <div className="app">
      <Sidebar currentSection={section} onSectionChange={handleSectionChange} />
      <main className="app-main">
        {showSectionForm && (
          <div className="section-form-container">
            {section === 'notes' && (
              <NotesGenerator onNotesGenerated={handleNotesGenerated} />
            )}
            {section === 'study-plan' && (
              <StudyPlan onPlanGenerated={handlePlanGenerated} />
            )}
            {section === 'time-management' && (
              <TimeManagement onScheduleGenerated={handleScheduleGenerated} />
            )}
            {section === 'revision' && (
              <RevisionStrategy onStrategyGenerated={handleStrategyGenerated} />
            )}
          </div>
        )}
        <Chatbot 
          messages={messages}
          onSendMessage={handleSendMessage}
          currentSection={section}
        />
      </main>
    </div>
  );
}

export default App;
