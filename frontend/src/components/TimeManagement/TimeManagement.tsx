import React, { useState } from 'react';
import './TimeManagement.css';

interface TimeManagementProps {
  onScheduleGenerated: (schedule: string) => void;
}

const TimeManagement: React.FC<TimeManagementProps> = ({ onScheduleGenerated }) => {
  const [examDate, setExamDate] = useState('');
  const [startDate, setStartDate] = useState('');
  const [subjects, setSubjects] = useState('');
  const [timeSlots, setTimeSlots] = useState('morning');
  const [studyStyle, setStudyStyle] = useState('focused');
  const [loading, setLoading] = useState(false);

  const handleGenerateSchedule = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!examDate || !startDate || !subjects.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    const start = new Date(startDate);
    const exam = new Date(examDate);
    const daysAvailable = Math.ceil(
      (exam.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysAvailable < 1) {
      alert('Exam date must be after start date');
      return;
    }

    setLoading(true);

    try {
      const subjectList = subjects
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s);

      let schedule = `# Exam Preparation Schedule\n\n`;
      schedule += `**Exam Date:** ${new Date(examDate).toLocaleDateString()}\n`;
      schedule += `**Start Date:** ${new Date(startDate).toLocaleDateString()}\n`;
      schedule += `**Days Available:** ${daysAvailable} days\n`;
      schedule += `**Study Style:** ${studyStyle}\n\n`;

      schedule += `## Daily Schedule Template\n\n`;
      
      if (timeSlots === 'morning' || timeSlots === 'full') {
        schedule += `### Morning Session (6:00 AM - 10:00 AM)\n`;
        schedule += `- 6:00 - 6:30: Fresh mind, concept learning\n`;
        schedule += `- 6:30 - 8:00: Deep dive into difficult topics\n`;
        schedule += `- 8:00 - 10:00: Practice problems & examples\n\n`;
      }

      if (timeSlots === 'afternoon' || timeSlots === 'full') {
        schedule += `### Afternoon Session (2:00 PM - 6:00 PM)\n`;
        schedule += `- 2:00 - 3:30: Subject revision\n`;
        schedule += `- 3:30 - 5:00: Practice questions\n`;
        schedule += `- 5:00 - 6:00: Doubt resolution & notes review\n\n`;
      }

      if (timeSlots === 'evening' || timeSlots === 'full') {
        schedule += `### Evening Session (7:00 PM - 10:00 PM)\n`;
        schedule += `- 7:00 - 8:00: Light revision of morning session\n`;
        schedule += `- 8:00 - 9:30: New topic learning or PYQ practice\n`;
        schedule += `- 9:30 - 10:00: Daily summary & next day planning\n\n`;
      }

      schedule += `## Week-wise Breakdown\n\n`;
      
      const subjectsPerWeek = Math.ceil(subjectList.length / Math.ceil(daysAvailable / 7));
      let currentSubjectIndex = 0;

      for (let week = 1; week <= Math.ceil(daysAvailable / 7); week++) {
        const weekStart = new Date(start);
        weekStart.setDate(weekStart.getDate() + (week - 1) * 7);
        
        schedule += `### Week ${week} (${weekStart.toLocaleDateString()})\n`;
        
        for (let i = 0; i < subjectsPerWeek && currentSubjectIndex < subjectList.length; i++) {
          schedule += `- **${subjectList[currentSubjectIndex]}**\n`;
          schedule += `  - Learn fundamentals\n`;
          schedule += `  - Solve practice problems\n`;
          schedule += `  - Attempt PYQs\n`;
          currentSubjectIndex++;
        }
        schedule += `- Final revision of previous week\n\n`;
      }

      schedule += `## Study Strategies by Style\n\n`;
      
      if (studyStyle === 'focused') {
        schedule += `### Focused Deep Learning\n`;
        schedule += `- Study one subject/topic at a time (2-3 hours)\n`;
        schedule += `- Complete understanding before moving on\n`;
        schedule += `- Practice multiple problems on same concept\n`;
        schedule += `- Best for: Building strong foundations\n\n`;
      } else if (studyStyle === 'interleaving') {
        schedule += `### Interleaving (Mix Different Topics)\n`;
        schedule += `- Study multiple topics in one session\n`;
        schedule += `- Switch every 30-45 minutes\n`;
        schedule += `- Better long-term retention\n`;
        schedule += `- Best for: Exam practice & revision\n\n`;
      }

      schedule += `## Daily Checklist\n\n`;
      schedule += `- [ ] Morning session completed\n`;
      schedule += `- [ ] Afternoon session completed\n`;
      schedule += `- [ ] Evening session completed\n`;
      schedule += `- [ ] Notes reviewed & updated\n`;
      schedule += `- [ ] Problems solved: __ out of __\n`;
      schedule += `- [ ] Doubts cleared\n`;
      schedule += `- [ ] Next day planned\n`;

      onScheduleGenerated(schedule);
    } catch (error) {
      console.error('Error generating schedule:', error);
      alert('Error generating schedule. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="time-management">
      <form onSubmit={handleGenerateSchedule} className="schedule-form">
        <div className="form-group">
          <label htmlFor="startDate">Start Date *</label>
          <input
            id="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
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
          <label>Preferred Study Times</label>
          <div className="radio-group">
            {['morning', 'afternoon', 'evening', 'full'].map((slot) => (
              <label key={slot} className="radio-label">
                <input
                  type="radio"
                  name="timeSlots"
                  value={slot}
                  checked={timeSlots === slot}
                  onChange={(e) => setTimeSlots(e.target.value)}
                  disabled={loading}
                />
                <span>
                  {slot === 'morning' && '🌅 Morning (6-10 AM)'}
                  {slot === 'afternoon' && '☀️ Afternoon (2-6 PM)'}
                  {slot === 'evening' && '🌙 Evening (7-10 PM)'}
                  {slot === 'full' && '24/7 Full Day Schedule'}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Study Style</label>
          <div className="radio-group">
            {['focused', 'interleaving'].map((style) => (
              <label key={style} className="radio-label">
                <input
                  type="radio"
                  name="studyStyle"
                  value={style}
                  checked={studyStyle === style}
                  onChange={(e) => setStudyStyle(e.target.value)}
                  disabled={loading}
                />
                <span>
                  {style === 'focused' && '🎯 Focused (Deep Learning)'}
                  {style === 'interleaving' && '🔄 Interleaving (Mixed Topics)'}
                </span>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Generating Schedule...' : 'Generate Time Schedule'}
        </button>
      </form>
    </div>
  );
};

export default TimeManagement;
