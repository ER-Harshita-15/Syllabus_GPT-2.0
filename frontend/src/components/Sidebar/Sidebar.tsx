import React from 'react';
import { BookOpen, Brain, Clock, RotateCcw } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  currentSection: string;
  onSectionChange: (section: 'notes' | 'study-plan' | 'time-management' | 'revision') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentSection, onSectionChange }) => {
  const sections = [
    {
      id: 'notes' as const,
      name: 'Notes Generation',
      icon: BookOpen,
      description: 'Create study notes',
    },
    {
      id: 'study-plan' as const,
      name: 'Study Plan',
      icon: Brain,
      description: 'Plan your studies',
    },
    {
      id: 'time-management' as const,
      name: 'Time Management',
      icon: Clock,
      description: 'Optimize your time',
    },
    {
      id: 'revision' as const,
      name: 'Revision Strategy',
      icon: RotateCcw,
      description: 'Master revision',
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <BookOpen size={28} />
          <h1>HyDE RAG</h1>
        </div>
        <p className="sidebar-subtitle">Study Notes Generator</p>
      </div>

      <nav className="sidebar-nav">
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = currentSection === section.id;
          
          return (
            <button
              key={section.id}
              className={`nav-button ${isActive ? 'active' : ''}`}
              onClick={() => onSectionChange(section.id)}
            >
              <Icon size={20} />
              <div className="nav-content">
                <span className="nav-name">{section.name}</span>
                <span className="nav-description">{section.description}</span>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="info-box">
          <h3>💡 Tip</h3>
          <p>Use different sections to manage your study workflow. Each section has dedicated features for your needs.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
