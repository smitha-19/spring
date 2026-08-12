// AI Analysis Engine — client-side heuristics as placeholders
// These can be replaced with real AI API calls (Whisper, DeepFace, NLP) later

export interface TextAnalysis {
  score: number;
  grammar: number;
  relevance: number;
  clarity: number;
  length: "short" | "adequate" | "detailed";
  keywords: string[];
}

export interface AudioAnalysis {
  score: number;
  fillerWords: number;
  clarity: number;
  pace: "slow" | "normal" | "fast";
}

export interface VideoAnalysis {
  score: number;
  confidence: number;
  eyeContact: number;
  dominantEmotion: string;
}

const TECH_KEYWORDS = [
  "algorithm", "api", "database", "function", "class", "object", "inheritance",
  "polymorphism", "encapsulation", "abstraction", "normalization", "sql", "rest",
  "http", "server", "client", "framework", "library", "pattern", "design",
  "scalable", "performance", "testing", "deployment", "agile", "scrum",
];

const GOOD_PHRASES = [
  "for example", "in my experience", "specifically", "as a result",
  "i achieved", "i led", "i improved", "measurable", "collaborated",
];

const FILLER_WORDS = ["um", "uh", "like", "you know", "basically", "actually", "literally", "sort of", "kind of"];

export function analyzeText(answer: string, questionCategory: string): TextAnalysis {
  const words = answer.trim().split(/\s+/);
  const wordCount = words.length;
  const lower = answer.toLowerCase();

  // Length assessment
  let length: "short" | "adequate" | "detailed" = "short";
  let lengthScore = 30;
  if (wordCount > 30) { length = "adequate"; lengthScore = 60; }
  if (wordCount > 80) { length = "detailed"; lengthScore = 85; }

  // Keyword detection
  const foundKeywords = TECH_KEYWORDS.filter((kw) => lower.includes(kw));
  const keywordScore = Math.min(100, foundKeywords.length * 15 + 20);

  // Good phrasing
  const goodPhraseCount = GOOD_PHRASES.filter((p) => lower.includes(p)).length;
  const clarityScore = Math.min(100, 40 + goodPhraseCount * 15 + (wordCount > 20 ? 20 : 0));

  // Simple grammar heuristic (sentence structure)
  const sentences = answer.split(/[.!?]+/).filter(Boolean);
  const avgSentenceLength = wordCount / Math.max(sentences.length, 1);
  const grammarScore = avgSentenceLength > 5 && avgSentenceLength < 25 ? 80 : 55;

  const relevance = questionCategory === "Technical" ? keywordScore : Math.min(100, 50 + goodPhraseCount * 20);

  const score = Math.round(lengthScore * 0.2 + grammarScore * 0.25 + relevance * 0.3 + clarityScore * 0.25);

  return { score, grammar: grammarScore, relevance, clarity: clarityScore, length, keywords: foundKeywords };
}

export function analyzeAudio(hasAudio: boolean): AudioAnalysis {
  if (!hasAudio) return { score: 50, fillerWords: 0, clarity: 50, pace: "normal" };
  // Simulated analysis — would use Whisper API in production
  const fillerWords = Math.floor(Math.random() * 5);
  const clarity = 60 + Math.floor(Math.random() * 30);
  const paces: ("slow" | "normal" | "fast")[] = ["slow", "normal", "fast"];
  const pace = paces[Math.floor(Math.random() * 3)];
  const score = Math.round(clarity * 0.6 + (100 - fillerWords * 10) * 0.4);
  return { score, fillerWords, clarity, pace };
}

export function analyzeVideo(hasVideo: boolean): VideoAnalysis {
  if (!hasVideo) return { score: 50, confidence: 50, eyeContact: 50, dominantEmotion: "Neutral" };
  // Simulated — would use DeepFace/OpenCV in production
  const confidence = 55 + Math.floor(Math.random() * 35);
  const eyeContact = 50 + Math.floor(Math.random() * 40);
  const emotions = ["Neutral", "Happy", "Confident", "Nervous"];
  const dominantEmotion = emotions[Math.floor(Math.random() * emotions.length)];
  const score = Math.round(confidence * 0.5 + eyeContact * 0.5);
  return { score, confidence, eyeContact, dominantEmotion };
}

export function generateFeedback(
  textAnalyses: TextAnalysis[],
  audioAnalyses: AudioAnalysis[],
  videoAnalyses: VideoAnalysis[]
) {
  const avgText = Math.round(textAnalyses.reduce((a, b) => a + b.score, 0) / textAnalyses.length);
  const avgAudio = Math.round(audioAnalyses.reduce((a, b) => a + b.score, 0) / audioAnalyses.length);
  const avgVideo = Math.round(videoAnalyses.reduce((a, b) => a + b.score, 0) / videoAnalyses.length);
  const finalScore = Math.round(avgText * 0.4 + avgAudio * 0.3 + avgVideo * 0.3);

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const suggestions: string[] = [];

  if (avgText >= 70) strengths.push("Clear explanation of concepts");
  else weaknesses.push("Answers could be more detailed and structured");

  if (textAnalyses.some((t) => t.keywords.length >= 2)) strengths.push("Good use of technical keywords");
  else suggestions.push("Include more relevant technical terminology");

  if (avgAudio >= 70) strengths.push("Clear speech delivery");
  else weaknesses.push("Speech clarity could be improved");

  if (audioAnalyses.some((a) => a.fillerWords > 3)) {
    weaknesses.push("Some filler words detected (um, uh, like)");
    suggestions.push("Practice reducing filler words");
  }

  if (avgVideo >= 70) strengths.push("Confident body language and posture");
  else weaknesses.push("Confidence level could be higher");

  if (videoAnalyses.some((v) => v.eyeContact < 60)) {
    suggestions.push("Maintain steady eye contact with the camera");
  }

  if (textAnalyses.some((t) => t.length === "short")) {
    weaknesses.push("Some answers were too brief");
    suggestions.push("Provide more detailed answers with real-world examples");
  }

  if (strengths.length === 0) strengths.push("Completed all questions");
  if (suggestions.length === 0) suggestions.push("Keep practicing regularly");

  return { finalScore, textScore: avgText, audioScore: avgAudio, videoScore: avgVideo, strengths, weaknesses, suggestions };
}
