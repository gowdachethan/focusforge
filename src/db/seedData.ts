import { DayOfWeek, TimetableSlot, UserSettings } from '../types';

export const DEFAULT_USER_SETTINGS: UserSettings = {
  id: 'user-settings',
  planVersion: 2,
  theme: 'dark',
  focusModeDefault: false,
  soundEnabled: true,
  browserNotificationsEnabled: false,
  preferredPartBTrack: 'Part B2',
  showAllOfficialSections: true,
  bhelAllocationTargetPercent: 60,
  gateAllocationTargetPercent: 75,
  skillsAllocationTargetPercent: 25,
  dailyStudyTargetMinutes: 170, // Mon–Sat: 45 + 15 + 30 + 30 + 20 + 15 + 15 = 170m
  weeklyStudyTargetHours: 24,
  pomodoroStudyMin: 25,
  pomodoroBreakMin: 5,
  standardStudyMin: 45,
  standardBreakMin: 10,
  deepWorkStudyMin: 90,
  deepWorkBreakMin: 15,
  customStudyMin: 30,
  customBreakMin: 10,
  spacedRepetitionIntervals: [1, 3, 7, 14, 30],
  examTargetDateIST: '2027-02-06',
  bhelExamTargetDateIST: '2027-01-27',
};

const MON_TO_SAT: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const WORKDAY_TEMPLATE: Omit<TimetableSlot, 'id' | 'day'>[] = [
  {
    startTime: '06:00',
    endTime: '06:30',
    title: 'Wake up & Morning Routine',
    category: 'Routine',
    notes: 'Hydrate, stretch, and prepare study desk.',
  },
  {
    startTime: '06:30',
    endTime: '07:15',
    title: 'BHEL Technical Theory',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    topicId: 'bhel-4-1-stress-types',
    notes: '15-point structured study: concept, AGV/robot examples, derivations & numericals.',
  },
  {
    startTime: '07:15',
    endTime: '07:30',
    title: 'Formula Revision',
    category: 'Revision',
    subjectId: 'bhel-phase-1',
    topicId: 'bhel-4-1-stress-types',
    notes: 'Active recall of formulas, units & common mistakes.',
  },
  {
    startTime: '07:30',
    endTime: '08:00',
    title: 'GATE-Specific Preparation',
    category: 'GATE',
    subjectId: 'gate-math',
    topicId: 'math-linear-algebra',
    notes: 'Parallel GATE 2027 RA prep (Linear Algebra, Calculus, Robotics & GA).',
  },
  {
    startTime: '08:00',
    endTime: '09:30',
    title: 'Get Ready and Travel',
    category: 'Routine',
  },
  {
    startTime: '09:30',
    endTime: '20:30',
    title: 'Office and Travel (Free-time prep optional)',
    category: 'Routine',
    notes: 'Log any office free-time study via Quick Log so it credits today’s target.',
  },
  {
    startTime: '20:30',
    endTime: '21:00',
    title: 'Dinner and Refreshment',
    category: 'Routine',
  },
  {
    startTime: '21:00',
    endTime: '21:30',
    title: 'Continue Technical Topic',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    topicId: 'bhel-4-1-stress-types',
    notes: 'Continue morning BHEL topic & degree-level numericals (skip if covered in office free time).',
  },
  {
    startTime: '21:30',
    endTime: '21:50',
    title: 'Previous-Year Questions (PYQs)',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    topicId: 'bhel-4-1-stress-types',
    notes: 'Solve verified BHEL ET (2025/2023/2019) & GATE PYQs.',
  },
  {
    startTime: '21:50',
    endTime: '22:00',
    title: 'Evening Break',
    category: 'Break',
    notes: 'Step away from screen, rest eyes.',
  },
  {
    startTime: '22:00',
    endTime: '22:15',
    title: 'Reasoning, English and GK',
    category: 'Non-Tech',
    subjectId: 'nt-reasoning',
    notes: 'Daily 15-minute BHEL non-technical sharpness block.',
  },
  {
    startTime: '22:15',
    endTime: '22:30',
    title: 'Revision and Mistake Analysis',
    category: 'Revision',
    notes: 'Update weak-concepts log, spaced repetition & daily reflection.',
  },
  {
    startTime: '22:30',
    endTime: '23:59',
    title: 'Sleep (10:30 PM – 6:00 AM)',
    category: 'Routine',
    notes: 'Protect 7.5 hours of sleep for memory consolidation.',
  },
];

const SUNDAY_TEMPLATE: Omit<TimetableSlot, 'id' | 'day'>[] = [
  {
    startTime: '08:00',
    endTime: '09:30',
    title: 'BHEL Technical Preparation',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    topicId: 'bhel-4-1-stress-types',
    notes: 'Deep concept mastery & degree-level problem solving.',
  },
  {
    startTime: '10:00',
    endTime: '11:00',
    title: 'GATE Preparation',
    category: 'GATE',
    subjectId: 'gate-math',
    topicId: 'math-linear-algebra',
    notes: 'Dedicated GATE 2027 RA block (Linear Algebra, Robotics, Control).',
  },
  {
    startTime: '11:00',
    endTime: '11:30',
    title: 'Formula Revision',
    category: 'Revision',
    notes: 'Full weekly formula recall & spaced repetition queue.',
  },
  {
    startTime: '16:00',
    endTime: '17:30',
    title: 'Mock Test or Previous-Year Question Paper',
    category: 'Mock Test',
    notes: 'Timed exam simulation under negative marking rules.',
  },
  {
    startTime: '17:30',
    endTime: '18:00',
    title: 'Mistake Analysis',
    category: 'Revision',
    notes: 'Diagnose wrong answers, update weak concepts & rest of evening free.',
  },
];

export function buildInitialTimetable(): TimetableSlot[] {
  const slots: TimetableSlot[] = [];
  for (const day of MON_TO_SAT) {
    WORKDAY_TEMPLATE.forEach((slot, idx) => {
      slots.push({
        ...slot,
        id: `tt-${day.toLowerCase()}-${idx + 1}`,
        day,
      });
    });
  }
  SUNDAY_TEMPLATE.forEach((slot, idx) => {
    slots.push({
      ...slot,
      id: `tt-sunday-${idx + 1}`,
      day: 'Sunday',
    });
  });
  return slots;
}
