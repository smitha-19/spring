import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, AlertCircle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreGauge } from "@/components/ScoreGauge";
import { getSession } from "@/lib/store";

export default function FeedbackPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const session = sessionId ? getSession(sessionId) : null;

  if (!session) {
    return (
      <div className="p-6 text-center">
        <p className="text-muted-foreground">Session not found.</p>
        <Button variant="outline" onClick={() => navigate("/dashboard")} className="mt-4">Back to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
        <ArrowLeft className="h-4 w-4 mr-1.5" /> Back
      </Button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="glass-card p-8 text-center">
          <h2 className="text-xl font-bold text-foreground mb-6">Interview Report</h2>
          <ScoreGauge score={session.finalScore} size={160} label="Final Score" />
          <p className="text-sm text-muted-foreground mt-4">
            {new Date(session.startTime).toLocaleDateString()} · {session.questions.length} Questions
          </p>
        </div>
      </motion.div>

      {/* Score breakdown */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4 text-center">
          <ScoreGauge score={session.textScore} size={80} />
          <p className="text-xs font-medium text-muted-foreground mt-2">Text Analysis</p>
          <p className="text-xs text-muted-foreground">40% weight</p>
        </div>
        <div className="glass-card p-4 text-center">
          <ScoreGauge score={session.audioScore} size={80} />
          <p className="text-xs font-medium text-muted-foreground mt-2">Audio Clarity</p>
          <p className="text-xs text-muted-foreground">30% weight</p>
        </div>
        <div className="glass-card p-4 text-center">
          <ScoreGauge score={session.videoScore} size={80} />
          <p className="text-xs font-medium text-muted-foreground mt-2">Video Confidence</p>
          <p className="text-xs text-muted-foreground">30% weight</p>
        </div>
      </div>

      {/* Strengths */}
      {session.strengths.length > 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle className="h-5 w-5 text-success" />
            <h3 className="text-sm font-semibold text-foreground">Strengths</h3>
          </div>
          <ul className="space-y-2">
            {session.strengths.map((s, i) => (
              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Weaknesses */}
      {session.weaknesses.length > 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <h3 className="text-sm font-semibold text-foreground">Areas for Improvement</h3>
          </div>
          <ul className="space-y-2">
            {session.weaknesses.map((w, i) => (
              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Suggestions */}
      {session.suggestions.length > 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-5 w-5 text-warning" />
            <h3 className="text-sm font-semibold text-foreground">Suggestions</h3>
          </div>
          <ul className="space-y-2">
            {session.suggestions.map((s, i) => (
              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-warning mt-1.5 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Per-question breakdown */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Question-by-Question</h3>
        <div className="space-y-4">
          {session.responses.map((r, i) => {
            const q = session.questions.find((q) => q.id === r.questionId);
            return (
              <div key={i} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <span className="text-xs font-medium text-primary">{q?.category}</span>
                    <p className="text-sm font-medium text-foreground">{q?.text}</p>
                  </div>
                  <span className={`text-sm font-bold shrink-0 ${r.aiScore >= 70 ? "text-success" : r.aiScore >= 50 ? "text-warning" : "text-destructive"}`}>
                    {r.aiScore}/100
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{r.answerText || "No text answer provided"}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3 pb-20 md:pb-0">
        <Button onClick={() => navigate("/interview")} className="flex-1">Practice Again</Button>
        <Button variant="outline" onClick={() => navigate("/dashboard")} className="flex-1">Dashboard</Button>
      </div>
    </div>
  );
}
