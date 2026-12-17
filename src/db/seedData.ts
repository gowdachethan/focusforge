import { DayOfWeek, TimetableSlot, UserSettings } from '../types';

export const DEFAULT_USER_SETTINGS: UserSettings = {
  id: 'user-settings',
  planVersion: 3,
  theme: 'dark',
  focusModeDefault: false,
  soundEnabled: true,
  browserNotificationsEnabled: false,
  preferredPartBTrack: 'Part B2',
  showAllOfficialSections: true,
  bhelAllocationTargetPercent: 60,
  gateAllocationTargetPercent: 75,
  skillsAllocationTargetPercent: 25,
  dailyStudyTargetMinutes: 170, // 2h 50m Mon–Sat (1h30m morning + 1h20m evening)
  weeklyStudyTargetHours: 21.5, // 21h 30m weekly scheduled
  pomodoroStudyMin: 25,
  pomodoroBreakMin: 5,
  standardStudyMin: 45,
  standardBreakMin: 10,
  deepWorkStudyMin: 90,
  deepWorkBreakMin: 15,
  customStudyMin: 20,
  customBreakMin: 5,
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
    title: 'Wake up and Freshen up',
    category: 'Routine',
    notes: 'Hydrate and settle into desk setup.',
  },
  {
    startTime: '06:30',
    endTime: '07:15',
    title: 'BHEL Technical Theory (Auto-advances by topic)',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    notes: 'Follows your current uncompleted BHEL topic sequentially.',
  },
  {
    startTime: '07:15',
    endTime: '07:30',
    title: 'Formula Revision',
    category: 'Revision',
    subjectId: 'bhel-phase-1',
    notes: 'Active recall of formulas, units & common mistakes.',
  },
  {
    startTime: '07:30',
    endTime: '08:00',
    title: 'GATE RA Preparation (Auto-advances by topic)',
    category: 'GATE',
    subjectId: 'gate-math',
    notes: 'Parallel GATE 2027 RA schedule (Linear Algebra -> Calculus -> DE -> Prob -> Prog -> DSA -> Robotics).',
  },
  {
    startTime: '08:00',
    endTime: '09:30',
    title: 'Breakfast, Getting Ready and Travel',
    category: 'Routine',
  },
  {
    startTime: '09:30',
    endTime: '20:30',
    title: 'Office Responsibilities & Return Travel',
    category: 'Routine',
    notes: 'Optional Office Free-Time prep (5m/10m/15m/20m/30m/45m) counts toward today’s target.',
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
    title: 'Continue Technical Topic & Solve Numericals',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    notes: 'Continues morning topic (or shifts to GATE/PYQs/Non-Tech if finished in office free time).',
  },
  {
    startTime: '21:30',
    endTime: '21:50',
    title: 'Verified PYQs or Labelled Practice Questions',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    notes: 'BHEL ET 2025/2023/2019 & overlapping GATE PYQs.',
  },
  {
    startTime: '21:50',
    endTime: '22:00',
    title: 'Break',
    category: 'Break',
  },
  {
    startTime: '22:00',
    endTime: '22:05',
    title: 'Reasoning (5m Sprint)',
    category: 'Non-Tech',
    subjectId: 'nt-reasoning',
  },
  {
    startTime: '22:05',
    endTime: '22:10',
    title: 'English (5m Sprint)',
    category: 'Non-Tech',
    subjectId: 'nt-english',
  },
  {
    startTime: '22:10',
    endTime: '22:15',
    title: 'General Knowledge (5m Sprint)',
    category: 'Non-Tech',
    subjectId: 'nt-gk',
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
    notes: '7 hours 30 minutes protected sleep.',
  },
];

const SUNDAY_TEMPLATE: Omit<TimetableSlot, 'id' | 'day'>[] = [
  {
    startTime: '07:00',
    endTime: '08:00',
    title: 'Wake up, Breakfast and Refreshment',
    category: 'Routine',
  },
  {
    startTime: '08:00',
    endTime: '09:30',
    title: 'BHEL Technical Preparation & Weekly Revision',
    category: 'BHEL',
    subjectId: 'bhel-phase-1',
    notes: 'Follows your current uncompleted BHEL topic + weekly consolidation.',
  },
  {
    startTime: '09:30',
    endTime: '10:00',
    title: 'Break',
    category: 'Break',
  },
  {
    startTime: '10:00',
    endTime: '11:00',
    title: 'GATE Preparation',
    category: 'GATE',
    subjectId: 'gate-math',
    notes: 'Dedicated GATE 2027 RA block.',
  },
  {
    startTime: '11:00',
    endTime: '11:30',
    title: 'Formula Revision',
    category: 'Revision',
  },
  {
    startTime: '11:30',
    endTime: '16:00',
    title: 'Lunch, Rest and Personal Activities',
    category: 'Routine',
  },
  {
    startTime: '16:00',
    endTime: '17:30',
    title: 'Sectional Mock Test or Timed PYQ Paper',
    category: 'Mock Test',
  },
  {
    startTime: '17:30',
    endTime: '18:00',
    title: 'Mock Test Mistake Analysis',
    category: 'Revision',
  },
  {
    startTime: '18:00',
    endTime: '22:30',
    title: 'Personal and Family Time',
    category: 'Routine',
  },
  {
    startTime: '22:30',
    endTime: '23:59',
    title: 'Sleep',
    category: 'Routine',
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
