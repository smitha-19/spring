export type QuestionCategory = "HR" | "Technical" | "Verbal";
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Question {
  id: string;
  text: string;
  category: QuestionCategory;
  difficulty: Difficulty;
}

export const questionBank: Question[] = [
  { id: "hr-1", text: "Tell me about yourself.", category: "HR", difficulty: "Easy" },
  { id: "hr-2", text: "Why should we hire you?", category: "HR", difficulty: "Medium" },
  { id: "hr-3", text: "What are your strengths and weaknesses?", category: "HR", difficulty: "Easy" },
  { id: "hr-4", text: "Where do you see yourself in 5 years?", category: "HR", difficulty: "Medium" },
  { id: "hr-5", text: "Why are you leaving your current job?", category: "HR", difficulty: "Medium" },
  { id: "hr-6", text: "Tell me about a time you showed leadership.", category: "HR", difficulty: "Hard" },
  { id: "tech-1", text: "Explain Object-Oriented Programming and its four pillars.", category: "Technical", difficulty: "Medium" },
  { id: "tech-2", text: "What is Database Normalization? Explain with examples.", category: "Technical", difficulty: "Hard" },
  { id: "tech-3", text: "Explain REST API and its key principles.", category: "Technical", difficulty: "Medium" },
  { id: "tech-4", text: "What is the difference between SQL and NoSQL databases?", category: "Technical", difficulty: "Easy" },
  { id: "tech-5", text: "Explain the concept of Big O notation.", category: "Technical", difficulty: "Hard" },
  { id: "tech-6", text: "What are design patterns? Name and explain three.", category: "Technical", difficulty: "Hard" },
  { id: "verb-1", text: "Describe a challenging situation you handled and what was the outcome.", category: "Verbal", difficulty: "Medium" },
  { id: "verb-2", text: "Explain a complex technical idea in simple terms.", category: "Verbal", difficulty: "Medium" },
  { id: "verb-3", text: "Speak for one minute about your favorite technology.", category: "Verbal", difficulty: "Easy" },
  { id: "verb-4", text: "How would you persuade someone to see your point of view?", category: "Verbal", difficulty: "Medium" },
  { id: "verb-5", text: "Tell me about a presentation you gave. What was the outcome?", category: "Verbal", difficulty: "Hard" },
  { id: "verb-6", text: "How do you handle disagreements with team members?", category: "Verbal", difficulty: "Easy" },
];

export type InterviewType = "HR" | "Technical" | "Verbal" | "Mixed";

export function selectRandomQuestions(count: number = 6, type: InterviewType = "Mixed"): Question[] {
  const filtered = type === "Mixed"
    ? questionBank
    : questionBank.filter((q) => q.category === type);
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
