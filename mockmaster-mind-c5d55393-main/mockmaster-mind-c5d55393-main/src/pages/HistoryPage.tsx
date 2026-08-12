import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import { getSessions } from "@/lib/store";
import { ScoreGauge } from "@/components/ScoreGauge";

interface HistoryPageProps {
  userId: string;
}

export default function HistoryPage({ userId }: HistoryPageProps) {
  const navigate = useNavigate();
  const sessions = useMemo(() => getSessions(userId).reverse(), [userId]);

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Interview History</h2>
        <p className="text-sm text-muted-foreground">Review your past interview sessions</p>
      </div>

      {sessions.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-foreground font-medium">No interviews yet</p>
          <p className="text-sm text-muted-foreground">Complete an interview to see it here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => navigate(`/feedback/${s.id}`)}
              className="w-full glass-card p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{s.questions.length} Questions · {s.responses.length} Answers</p>
                <p className="text-xs text-muted-foreground">{new Date(s.startTime).toLocaleString()}</p>
                <div className="flex gap-3 mt-1">
                  <span className="text-xs text-muted-foreground">Text: {s.textScore}</span>
                  <span className="text-xs text-muted-foreground">Audio: {s.audioScore}</span>
                  <span className="text-xs text-muted-foreground">Video: {s.videoScore}</span>
                </div>
              </div>
              <ScoreGauge score={s.finalScore} size={56} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
