export type FoundationQuestion = [prompt: string, options: [string,string,string,string], correct: number, explanation: string];
export type FoundationLesson = { title: string; paragraphs: string[]; bullets: string[]; takeaway?: string };
export type FoundationModule = {
  slug: string; title: string; section: string; minutes: number; summary: string;
  outcomes: string[]; lessons: FoundationLesson[];
  scenario: { title: string; context: string; question: string; example: string };
  questions: FoundationQuestion[]; sources: string[];
};
export type FoundationModuleProgress = { response?: string; passed?: boolean; score?: number; attempts?: number; lastSubmitted?: string };
export type FoundationProgress = { modules?: Record<string, FoundationModuleProgress>; lastModule?: string };
