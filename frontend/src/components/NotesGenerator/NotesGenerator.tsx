import React, { useState } from 'react';
import { generateNotes, generateAndExportPDF } from '../../services/api';
import './NotesGenerator.css';

interface NotesGeneratorProps {
  onNotesGenerated: (notes: string) => void;
}

const NotesGenerator: React.FC<NotesGeneratorProps> = ({ onNotesGenerated }) => {
  const [subject, setSubject] = useState('');
  const [chapter, setChapter] = useState('');
  const [includePYQ, setIncludePYQ] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateNotes = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) {
      setError('Please enter a subject');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await generateNotes({
        syllabus_text: chapter || subject,
        subject,
        use_pyq: includePYQ,
        top_k: 10,
      });

      onNotesGenerated(response.notes_markdown);
    } catch (err) {
      setError('Failed to generate notes. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    if (!subject.trim()) {
      setError('Please enter a subject');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const blob = await generateAndExportPDF({
        syllabus_text: chapter || subject,
        subject,
        use_pyq: includePYQ,
        top_k: 10,
        filename: `${subject}-notes.pdf`,
        title: `Study Notes - ${subject}`,
      });

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${subject}-notes.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to export PDF. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="notes-generator">
      <form onSubmit={handleGenerateNotes} className="generator-form">
        <div className="form-group">
          <label htmlFor="subject">Subject *</label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Machine Learning, Data Science"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="chapter">Chapter / Topic</label>
          <input
            id="chapter"
            type="text"
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            placeholder="e.g., Chapter 3: Neural Networks (optional)"
            disabled={loading}
          />
        </div>

        <div className="form-group checkbox">
          <label>
            <input
              type="checkbox"
              checked={includePYQ}
              onChange={(e) => setIncludePYQ(e.target.checked)}
              disabled={loading}
            />
            <span>Include Previous Year Questions</span>
          </label>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Generating...' : 'Generate Notes'}
          </button>
          <button
            type="button"
            onClick={handleExportPDF}
            disabled={loading}
            className="btn-secondary"
          >
            {loading ? 'Processing...' : 'Export as PDF'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NotesGenerator;
