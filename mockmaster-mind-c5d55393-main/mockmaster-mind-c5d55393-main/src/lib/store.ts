import { Question } from "./questions";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Response {
  questionId: string;
  answerText: string;
  audioUrl?: string;
  videoUrl?: string;
  aiScore: number;
  feedback: string;
}

export interface InterviewSession {
  id: string;
  userId: string;
  startTime: string;
  endTime?: string;
  finalScore: number;
  questions: Question[];
  responses: Response[];
  textScore: number;
  audioScore: number;
  videoScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

const USERS_KEY = "mock_interview_users";
const CURRENT_USER_KEY = "mock_interview_current_user";
const SESSIONS_KEY = "mock_interview_sessions";

export function getUsers(): User[] {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function saveUser(user: User) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): User | null {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function setCurrentUser(user: User | null) {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export function getSessions(userId: string): InterviewSession[] {
  const all: InterviewSession[] = JSON.parse(localStorage.getItem(SESSIONS_KEY) || "[]");
  return all.filter((s) => s.userId === userId);
}

export function saveSession(session: InterviewSession) {
  const all: InterviewSession[] = JSON.parse(localStorage.getItem(SESSIONS_KEY) || "[]");
  const idx = all.findIndex((s) => s.id === session.id);
  if (idx >= 0) all[idx] = session;
  else all.push(session);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(all));
}

export function getSession(sessionId: string): InterviewSession | null {
  const all: InterviewSession[] = JSON.parse(localStorage.getItem(SESSIONS_KEY) || "[]");
  return all.find((s) => s.id === sessionId) || null;
}
