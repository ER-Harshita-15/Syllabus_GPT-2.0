import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import './Chatbot.css';
import { Message } from '../../types';

interface ChatbotProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  currentSection: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ messages, onSendMessage, currentSection }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const filteredMessages = messages.filter(
    msg => !msg.section || msg.section === currentSection || msg.id === messages[0].id
  );

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h2>
          {currentSection === 'notes' && '📚 Notes Generation'}
          {currentSection === 'study-plan' && '📋 Study Plan'}
          {currentSection === 'time-management' && '⏱️ Time Management'}
          {currentSection === 'revision' && '🔄 Revision Strategy'}
        </h2>
        <p className="header-subtitle">
          {currentSection === 'notes' && 'Generate customized study notes'}
          {currentSection === 'study-plan' && 'Create your personalized study plan'}
          {currentSection === 'time-management' && 'Optimize your study schedule'}
          {currentSection === 'revision' && 'Master effective revision techniques'}
        </p>
      </div>

      <div className="messages-container">
        {filteredMessages.map((message) => (
          <div key={message.id} className={`message-group ${message.role}`}>
            <div className="message-avatar">
              {message.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className={`message ${message.role}`}>
              <div className="message-content">
                {message.role === 'assistant' ? (
                  <ReactMarkdown className="markdown-content">
                    {message.content}
                  </ReactMarkdown>
                ) : (
                  message.content
                )}
              </div>
              <span className="message-time">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message-group assistant">
            <div className="message-avatar">🤖</div>
            <div className="message assistant loading">
              <Loader className="spinner" size={20} />
              <span>Processing...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              currentSection === 'notes'
                ? 'Ask for notes on a chapter, subject, or topic...'
                : currentSection === 'study-plan'
                ? 'Describe your exam and available time...'
                : currentSection === 'time-management'
                ? 'Tell me your exam date and daily availability...'
                : 'Ask about revision strategies and techniques...'
            }
            className="message-input"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="send-button"
            title="Send message (Shift+Enter for new line)"
          >
            <Send size={20} />
          </button>
        </div>
        <div className="input-footer">
          <span className="input-hint">Press Enter to send, Shift+Enter for new line</span>
          <button className="export-button" title="Export notes as PDF">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
