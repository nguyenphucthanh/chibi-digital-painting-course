import course1 from './course.json';
import courseValueLighting from './course-value-lighting.json';
import course2 from './course-2.json';

// Course Value & Lighting: session 9, lessons 25-27.
// Course 2 (colour / blending) continues after it: sessions 10-11, lessons 28-33.
const SESSION_OFFSET_VL = course1.lessons.at(-1)!.session;
const LESSON_OFFSET_VL = course1.lessons.at(-1)!.lesson;
const SESSION_OFFSET_C2 = SESSION_OFFSET_VL + courseValueLighting.lessons.at(-1)!.session;
const LESSON_OFFSET_C2 = LESSON_OFFSET_VL + courseValueLighting.lessons.at(-1)!.lesson;

export interface Lesson {
  n: number; // global lesson number (tiết)
  session: number; // global session number (buổi)
  slug: string; // buoi-1-tiet-1
  title: string;
  sessionTitle: string;
  accent: string;
  duration: string;
  goal: string;
  courseTitle: string;
  audience: string;
  brushes: string[];
  inClass: string;
  homework: string;
}

const from = (c: typeof course1, so: number, lo: number): Lesson[] =>
  c.lessons.map((l) => {
    const session = l.session + so;
    const n = l.lesson + lo;
    return {
      n,
      session,
      slug: `buoi-${session}-tiet-${n}`,
      title: l.title,
      sessionTitle: l.session_title,
      accent: l.accent_color,
      duration: l.duration,
      goal: l.goal,
      courseTitle: c.course_title,
      audience: c.target_audience,
      brushes: l.procreate_tools.brushes_used,
      inClass: l.exercises.in_class,
      homework: l.exercises.homework,
    };
  });

export const lessons: Lesson[] = [
  ...from(course1, 0, 0),
  ...from(courseValueLighting as typeof course1, SESSION_OFFSET_VL, LESSON_OFFSET_VL),
  ...from(course2 as typeof course1, SESSION_OFFSET_C2, LESSON_OFFSET_C2),
];

export const getLesson = (n: number) => lessons.find((l) => l.n === n)!;

export const sessions = [...new Set(lessons.map((l) => l.session))].map((s) => {
  const ls = lessons.filter((l) => l.session === s);
  return { n: s, title: ls[0].sessionTitle, accent: ls[0].accent, lessons: ls };
});

export const course = { title: course1.course_title, audience: course1.target_audience, style: course1.style, brushKit: course1.brush_kit };
