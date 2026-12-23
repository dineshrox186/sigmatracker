import type { Subject } from '../data/chapters';
import { JEE200_PLAN_TARGETS, jee200PlanItems } from '../data/jee200Plan';

export type JEE200ChecklistProgress = Record<string, boolean>;

export type JEE200SubjectEstimate = {
  subject: Subject;
  target: number;
  marks: number;
  coveragePercent: number;
  checked: number;
  total: number;
};

export type JEE200Estimate = {
  target: number;
  marks: number;
  coveragePercent: number;
  checked: number;
  total: number;
  reached200: boolean;
  subjects: JEE200SubjectEstimate[];
};

/**
 * Converts completed, weighted study blocks into a planning-coverage estimate.
 * It is not an exam-score prediction: the weights allocate each subject's planning
 * target across topics and do not claim official NTA question or marks weightage.
 */
export function estimateJEE200Plan(progress: JEE200ChecklistProgress): JEE200Estimate {
  const subjects: Subject[] = ['Physics', 'Chemistry', 'Mathematics'];
  const breakdown = subjects.map((subject) => {
    const items = jee200PlanItems.filter((item) => item.subject === subject);
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    const completedWeight = items.reduce(
      (sum, item) => sum + (progress[item.id] ? item.weight : 0),
      0
    );
    const target = JEE200_PLAN_TARGETS[subject];
    const coveragePercent = totalWeight > 0 ? (completedWeight / totalWeight) * 100 : 0;
    const marks = target * (coveragePercent / 100);
    return {
      subject,
      target,
      marks,
      coveragePercent,
      checked: items.filter((item) => Boolean(progress[item.id])).length,
      total: items.length
    };
  });

  const target = subjects.reduce((sum, subject) => sum + JEE200_PLAN_TARGETS[subject], 0);
  const marks = breakdown.reduce((sum, subject) => sum + subject.marks, 0);
  const checked = breakdown.reduce((sum, subject) => sum + subject.checked, 0);
  const total = breakdown.reduce((sum, subject) => sum + subject.total, 0);

  return {
    target,
    marks,
    coveragePercent: target > 0 ? (marks / target) * 100 : 0,
    checked,
    total,
    reached200: marks >= 200,
    subjects: breakdown
  };
}
