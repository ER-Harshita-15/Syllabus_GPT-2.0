import React, { useState } from 'react';
import './StudyPlan.css';

interface StudyPlanProps {
  onPlanGenerated: (plan: string) => void;
}

const StudyPlan: React.FC<StudyPlanProps> = ({ onPlanGenerated }) => {
  const [examDate, setExamDate] = useState('');
  const [subjects, setSubjects] = useState('');
  const [hoursPerDay, setHoursPerDay] = useState(2);
  const [studyDays, setStudyDays] = useState(30);
  const [loading, setLoading] = useState(false);

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!examDate || !subjects.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const subjectList = subjects
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s);

      const totalHours = hoursPerDay * studyDays;
      const hoursPerSubject = totalHours / subjectList.length;

      let plan = `# Study Plan\n\n`;
      plan += `**Exam Date:** ${new Date(examDate).toLocaleDateString()}\n`;
      plan += `**Total Study Days:** ${studyDays}\n`;
      plan += `**Daily Study Hours:** ${hoursPerDay}\n`;
      plan += `**Total Study Hours:** ${totalHours}\n\n`;

      plan += `## Subject-wise Breakdown\n\n`;
      subjectList.forEach((subject, index) => {
        plan += `### ${index + 1}. ${subject}\n`;
        plan += `- **Allocated Hours:** ${hoursPerSubject.toFixed(1)} hours\n`;
        plan += `- **Daily Hours:** ${(hoursPerSubject / studyDays).toFixed(1)} hours\n`;
        plan += `- **Suggested Topics:**\n  - Fundamentals and Core Concepts\n  - Advanced Topics\n  - Practice Problems\n  - Revision\n\n`;
      });

      plan += `## Weekly Schedule Template\n\n`;
      plan += `| Week | Focus Areas | Revision |\n`;
      plan += `|------|------------|----------|\n`;
      for (let i = 1; i <= Math.ceil(studyDays / 7); i++) {
        plan += `| Week ${i} | New Topics | Previous Weeks |\n`;
      }

      plan += `\n## Tips for Success\n\n`;
      plan += `- Study difficult topics when you're most alert\n`;
      plan += `- Take regular breaks (5-10 mins per hour)\n`;
      plan += `- Practice previous year questions regularly\n`;
      plan += `- Do final revision 1-2 days before exam\n`;
      plan += `- Stay consistent with your schedule\n`;

      onPlanGenerated(plan);
    } catch (error) {
      console.error('Error generating plan:', error);
      alert('Error generating plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="study-plan">
      <form onSubmit={handleGeneratePlan} className="plan-form">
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
          <label htmlFor="hoursPerDay">
            Daily Study Hours: <span className="value-display">{hoursPerDay}h</span>
          </label>
          <input
            id="hoursPerDay"
            type="range"
            min="1"
            max="8"
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
            disabled={loading}
          />
          <div className="range-labels">
            <span>1h</span>
            <span>8h</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="studyDays">
            Study Days: <span className="value-display">{studyDays} days</span>
          </label>
          <input
            id="studyDays"
            type="range"
            min="7"
            max="90"
            value={studyDays}
            onChange={(e) => setStudyDays(Number(e.target.value))}
            disabled={loading}
          />
          <div className="range-labels">
            <span>7 days</span>
            <span>90 days</span>
          </div>
        </div>

        <div className="form-summary">
          <p>
            <strong>Total Study Hours:</strong> {hoursPerDay * studyDays} hours
          </p>
          <p>
            <strong>Per Subject:</strong> {((hoursPerDay * studyDays) / Math.max(subjects.split(',').filter(s => s.trim()).length, 1)).toFixed(1)} hours
          </p>
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Generating Plan...' : 'Generate Study Plan'}
        </button>
      </form>
    </div>
  );
};

export default StudyPlan;
