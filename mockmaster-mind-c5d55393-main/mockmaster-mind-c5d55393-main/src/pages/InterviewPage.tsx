import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Video, VideoOff, Send, Play, ArrowRight, Users, Code, Shuffle, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { selectRandomQuestions, type Question, type InterviewType } from "@/lib/questions";
import { saveSession, type InterviewSession, type Response as IResponse } from "@/lib/store";
import { analyzeText, analyzeAudio, analyzeVideo, generateFeedback } from "@/lib/ai-analysis";

interface InterviewPageProps {
  userId: string;
}

type Stage = "setup" | "category" | "interview" | "analyzing";

const categoryOptions: { type: InterviewType; label: string; description: string; icon: React.ReactNode }[] = [
  { type: "HR", label: "HR Interview", description: "Behavioral & situational questions", icon: <Users className="h-6 w-6" /> },
  { type: "Technical", label: "Technical Interview", description: "Technical concepts & problem solving", icon: <Code className="h-6 w-6" /> },
  { type: "Verbal", label: "Verbal Interview", description: "Communication & presentation skills", icon: <MessageSquare className="h-6 w-6" /> },
  { type: "Mixed", label: "Mixed Interview", description: "Questions from all categories", icon: <Shuffle className="h-6 w-6" /> },
];

export default function InterviewPage({ userId }: InterviewPageProps) {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>("setup");
  const [selectedType, setSelectedType] = useState<InterviewType>("Mixed");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answerText, setAnswerText] = useState("");
  const [timeLeft, setTimeLeft] = useState(75);
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [isRecordingVideo, setIsRecordingVideo] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);
  const [responses, setResponses] = useState<IResponse[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval>>();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const currentQuestion = questions[currentIdx];
  const progress = questions.length ? ((currentIdx + 1) / questions.length) * 100 : 0;
  const typeLabel = categoryOptions.find((c) => c.type === selectedType)?.label || "Mock Interview";

  useEffect(() => {
    if (stage !== "interview") return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { handleSubmitAnswer(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [stage, currentIdx]);

  const startInterview = (type: InterviewType) => {
    setSelectedType(type);
    const q = selectRandomQuestions(6, type);
    setQuestions(q);
    setCurrentIdx(0);
    setResponses([]);
    setTimeLeft(75);
    setStage("interview");
  };

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch { /* Webcam not available */ }
  };

  const stopWebcam = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  useEffect(() => {
    if (stage === "interview") startWebcam();
    return () => stopWebcam();
  }, [stage]);

  const toggleAudioRecording = () => {
    if (isRecordingAudio) {
      mediaRecorderRef.current?.stop();
      setIsRecordingAudio(false);
      setHasAudio(true);
    } else {
      if (!streamRef.current) return;
      const mr = new MediaRecorder(streamRef.current);
      mr.start();
      mediaRecorderRef.current = mr;
      setIsRecordingAudio(true);
    }
  };

  const toggleVideoRecording = () => {
    setIsRecordingVideo(!isRecordingVideo);
    setHasVideo(!isRecordingVideo);
  };

  const handleSubmitAnswer = useCallback(() => {
    clearInterval(timerRef.current);
    if (!currentQuestion) return;

    const textAnalysis = analyzeText(answerText, currentQuestion.category);
    const audioAnalysis = analyzeAudio(hasAudio);
    const videoAnalysis = analyzeVideo(hasVideo);
    const score = Math.round(textAnalysis.score * 0.4 + audioAnalysis.score * 0.3 + videoAnalysis.score * 0.3);

    const response: IResponse = {
      questionId: currentQuestion.id,
      answerText,
      aiScore: score,
      feedback: `Text: ${textAnalysis.score}/100, Audio: ${audioAnalysis.score}/100, Video: ${videoAnalysis.score}/100`,
      audioUrl: hasAudio ? "recorded" : undefined,
      videoUrl: hasVideo ? "recorded" : undefined,
    };

    const newResponses = [...responses, response];
    setResponses(newResponses);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setAnswerText("");
      setTimeLeft(75);
      setHasAudio(false);
      setHasVideo(false);
      setIsRecordingAudio(false);
      setIsRecordingVideo(false);
    } else {
      setStage("analyzing");
      stopWebcam();

      const textAnalyses = newResponses.map((r) => analyzeText(r.answerText, questions.find(q => q.id === r.questionId)?.category || "HR"));
      const audioAnalyses = newResponses.map((r) => analyzeAudio(!!r.audioUrl));
      const videoAnalyses = newResponses.map((r) => analyzeVideo(!!r.videoUrl));
      const fb = generateFeedback(textAnalyses, audioAnalyses, videoAnalyses);

      const session: InterviewSession = {
        id: crypto.randomUUID(),
        userId,
        startTime: new Date().toISOString(),
        endTime: new Date().toISOString(),
        finalScore: fb.finalScore,
        questions,
        responses: newResponses,
        textScore: fb.textScore,
        audioScore: fb.audioScore,
        videoScore: fb.videoScore,
        strengths: fb.strengths,
        weaknesses: fb.weaknesses,
        suggestions: fb.suggestions,
      };
      saveSession(session);
      setTimeout(() => navigate(`/feedback/${session.id}`), 1500);
    }
  }, [answerText, currentIdx, currentQuestion, hasAudio, hasVideo, navigate, questions, responses, userId]);

  if (stage === "setup") {
    return (
      <div className="p-6 max-w-lg mx-auto flex flex-col items-center justify-center min-h-[70vh]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Play className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Ready to Practice?</h2>
          <p className="text-muted-foreground mb-6 text-sm">Choose your interview type to get started.</p>
          <Button onClick={() => setStage("category")} size="lg">Start Interview</Button>
        </motion.div>
      </div>
    );
  }

  if (stage === "category") {
    return (
      <div className="p-6 max-w-xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
          <h2 className="text-2xl font-bold text-foreground mb-1 text-center">Select Interview Type</h2>
          <p className="text-muted-foreground mb-8 text-sm text-center">Pick a category to focus your practice session.</p>
          <div className="grid gap-4">
            {categoryOptions.map((opt) => (
              <button
                key={opt.type}
                onClick={() => startInterview(opt.type)}
                className="flex items-center gap-4 p-5 rounded-xl border border-border bg-card hover:border-primary hover:bg-primary/5 transition-all text-left group"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {opt.icon}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{opt.label}</div>
                  <div className="text-sm text-muted-foreground">{opt.description}</div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
          <Button variant="ghost" className="mt-6 mx-auto block" onClick={() => setStage("setup")}>Back</Button>
        </motion.div>
      </div>
    );
  }

  if (stage === "analyzing") {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-foreground font-medium">Analyzing your responses...</p>
          <p className="text-sm text-muted-foreground">Generating AI feedback</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      {/* Header with category */}
      <div className="mb-4">
        <h2 className="text-lg font-bold text-foreground">{typeLabel}</h2>
      </div>

      {/* Top bar */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground font-medium">Question {currentIdx + 1} of {questions.length}</span>
          <span className={`font-bold tabular-nums ${timeLeft <= 15 ? "text-destructive timer-pulse" : "text-foreground"}`}>
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
          </span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Video preview */}
      <div className="relative glass-card overflow-hidden rounded-xl mb-6 aspect-video bg-foreground/5">
        <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {(isRecordingAudio || isRecordingVideo) && (
            <span className="flex items-center gap-1.5 bg-destructive/90 text-destructive-foreground px-2.5 py-1 rounded-full text-xs font-medium">
              <span className="h-2 w-2 rounded-full bg-destructive-foreground animate-pulse" />
              Recording
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3 text-xs bg-card/80 backdrop-blur px-2 py-1 rounded text-muted-foreground">
          AI Tracking Active
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div key={currentIdx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
          <div className="mb-4">
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">{currentQuestion?.category}</span>
            <h3 className="text-lg font-semibold text-foreground mt-2">{currentQuestion?.text}</h3>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Text answer */}
      <Textarea
        value={answerText}
        onChange={(e) => setAnswerText(e.target.value)}
        placeholder="Type your answer here..."
        className="min-h-[100px] mb-4 resize-none"
      />

      {/* Controls */}
      <div className="flex items-center gap-3 flex-wrap">
        <Button variant={isRecordingAudio ? "destructive" : "outline"} size="sm" onClick={toggleAudioRecording}>
          {isRecordingAudio ? <MicOff className="h-4 w-4 mr-1.5" /> : <Mic className="h-4 w-4 mr-1.5" />}
          {isRecordingAudio ? "Stop Audio" : hasAudio ? "Re-record" : "Record Audio"}
        </Button>
        <Button variant={isRecordingVideo ? "destructive" : "outline"} size="sm" onClick={toggleVideoRecording}>
          {isRecordingVideo ? <VideoOff className="h-4 w-4 mr-1.5" /> : <Video className="h-4 w-4 mr-1.5" />}
          {isRecordingVideo ? "Stop Video" : hasVideo ? "Re-record" : "Record Video"}
        </Button>
        <div className="flex-1" />
        <Button onClick={handleSubmitAnswer} disabled={!answerText.trim() && !hasAudio && !hasVideo}>
          {currentIdx < questions.length - 1 ? (
            <>Next <ArrowRight className="h-4 w-4 ml-1.5" /></>
          ) : (
            <>Submit <Send className="h-4 w-4 ml-1.5" /></>
          )}
        </Button>
      </div>
    </div>
  );
}