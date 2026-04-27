import React, { useState } from 'react';
import './RevisionStrategy.css';

interface RevisionStrategyProps {
  onStrategyGenerated: (strategy: string) => void;
}

const RevisionStrategy: React.FC<RevisionStrategyProps> = ({ onStrategyGenerated }) => {
  const [subjects, setSubjects] = useState('');
  const [examDate, setExamDate] = useState('');
  const [strategy, setStrategy] = useState('spaced-repetition');
  const [loading, setLoading] = useState(false);

  const handleGenerateStrategy = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!subjects.trim() || !examDate) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const subjectList = subjects
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s);

      const exam = new Date(examDate);
      const today = new Date();
      const daysLeft = Math.ceil((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

      let strategyText = `# Revision Strategy for Final Exam\n\n`;
      strategyText += `**Exam Date:** ${exam.toLocaleDateString()}\n`;
      strategyText += `**Days Until Exam:** ${daysLeft} days\n`;
      strategyText += `**Revision Strategy:** ${strategy.replace('-', ' ').toUpperCase()}\n\n`;

      if (strategy === 'spaced-repetition') {
        strategyText += `## Spaced Repetition Strategy\n\n`;
        strategyText += `Revisit material at increasing intervals to fight the forgetting curve:\n\n`;
        strategyText += `### Revision Schedule\n`;
        strategyText += `- **1st Revision:** After 1 day of learning\n`;
        strategyText += `- **2nd Revision:** After 3 days\n`;
        strategyText += `- **3rd Revision:** After 1 week\n`;
        strategyText += `- **4th Revision:** After 2 weeks\n`;
        strategyText += `- **5th Revision:** After 1 month\n\n`;

        strategyText += `### Daily Revision Plan (${daysLeft} days)\n\n`;
        const daysPerPhase = Math.floor(daysLeft / 5);
        
        for (let i = 1; i <= 5; i++) {
          const startDay = (i - 1) * daysPerPhase + 1;
          const endDay = i === 5 ? daysLeft : i * daysPerPhase;
          strategyText += `**Phase ${i}: Days ${startDay}-${endDay}**\n`;
          
          subjectList.forEach((subject, idx) => {
            strategyText += `- ${subject} (Revision ${i})\n`;
          });
          strategyText += `\n`;
        }
      } else if (strategy === 'interleaving') {
        strategyText += `## Interleaving Strategy\n\n`;
        strategyText += `Mix different topics and subjects during each revision session:\n\n`;
        strategyText += `### How Interleaving Works\n`;
        strategyText += `- Study multiple subjects in the same session\n`;
        strategyText += `- Mix easy, medium, and hard topics\n`;
        strategyText += `- Switch topics every 30-45 minutes\n`;
        strategyText += `- Better retention for long-term memory\n\n`;

        strategyText += `### Daily Revision Blocks\n\n`;
        const blockDuration = 45; // minutes per topic
        strategyText += `Each block is ${blockDuration} minutes per subject.\n\n`;

        for (let day = 1; day <= Math.min(7, daysLeft); day++) {
          strategyText += `**Day ${day}**\n`;
          subjectList.forEach((subject, idx) => {
            const startTime = 6 + Math.floor((idx * blockDuration) / 60);
            const startMin = (idx * blockDuration) % 60;
            const endMin = (startMin + blockDuration) % 60;
            const endTime = startTime + Math.floor((startMin + blockDuration) / 60);
            
            strategyText += `- ${startTime}:${String(startMin).padStart(2, '0')} - ${endTime}:${String(endMin).padStart(2, '0')}: ${subject}\n`;
          });
          strategyText += `\n`;
        }
      } else {
        strategyText += `## Mixed Strategy\n\n`;
        strategyText += `Combine both spaced repetition and interleaving:\n\n`;
        strategyText += `### Week Structure\n`;
        strategyText += `- **Monday-Tuesday:** Deep revision on 1-2 subjects (Spaced Repetition)\n`;
        strategyText += `- **Wednesday:** Interleave all subjects for variety\n`;
        strategyText += `- **Thursday-Friday:** Subject-specific problem solving\n`;
        strategyText += `- **Saturday:** Full mock test with interleaved topics\n`;
        strategyText += `- **Sunday:** Weak area focus with spaced intervals\n\n`;
      }

      strategyText += `## Effective Revision Techniques\n\n`;
      strategyText += `### 1. Active Recall\n`;
      strategyText += `- Close your book and write from memory\n`;
      strategyText += `- Create flashcards for key concepts\n`;
      strategyText += `- Teach topics to someone else\n\n`;

      strategyText += `### 2. Practice Problems\n`;
      strategyText += `- Solve previous year questions (PYQs)\n`;
      strategyText += `- Attempt mock exams\n`;
      strategyText += `- Time yourself to build speed\n\n`;

      strategyText += `### 3. Note Review\n`;
      strategyText += `- Condense notes to 1-2 pages per chapter\n`;
      strategyText += `- Highlight only key formulas and definitions\n`;
      strategyText += `- Use mind maps for complex topics\n\n`;

      strategyText += `### 4. Doubt Resolution\n`;
      strategyText += `- Maintain a \"doubt diary\"\n`;
      strategyText += `- Clear doubts immediately\n`;
      strategyText += `- Revisit doubts before the exam\n\n`;

      strategyText += `## Pre-Exam Checklist\n\n`;
      strategyText += `- [ ] All subjects revised at least once\n`;
      strategyText += `- [ ] Important formulas memorized\n`;
      strategyText += `- [ ] 10+ mock tests attempted\n`;
      strategyText += `- [ ] All previous year questions solved\n`;
      strategyText += `- [ ] Weak areas identified and revised\n`;
      strategyText += `- [ ] Exam pattern and syllabus understood\n`;
      strategyText += `- [ ] Good sleep for 2 days before exam\n`;

      onStrategyGenerated(strategyText);
    } catch (error) {
      console.error('Error generating strategy:', error);
      alert('Error generating strategy. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="revision-strategy">
      <form onSubmit={handleGenerateStrategy} className="strategy-form">
        <div className="form-group">
          <label htmlFor="subjects">Subjects (comma-separated) *</label>
          <input
            id="subjects"
            type="text"
            value={subjects}
            onChange={(e) => setSubjects(e.target.value)}
            placeholder="e.g., Math, Physics, Chemistry"
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="examDate">Exam Date *</label>
          <input
            id="examDate"
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label>Revision Strategy</label>
          <div className="radio-group">
            {[
              { value: 'spaced-repetition', label: '📊 Spaced Repetition', desc: 'Revisit material at intervals' },
              { value: 'interleaving', label: '🔄 Interleaving', desc: 'Mix different topics' },
              { value: 'mixed', label: '⚡ Mixed Approach', desc: 'Combination of both' },
            ].map((option) => (
              <label key={option.value} className="radio-label">
                <input
                  type="radio"
                  name="strategy"
                  value={option.value}
                  checked={strategy === option.value}
                  onChange={(e) => setStrategy(e.target.value)}
                  disabled={loading}
                />
                <div className="radio-content">
                  <span className="radio-main">{option.label}</span>
                  <span className="radio-desc">{option.desc}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Generating Strategy...' : 'Generate Revision Plan'}
        </button>
      </form>
    </div>
  );
};

export default RevisionStrategy;
