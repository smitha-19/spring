import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart3, Target, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/MetricCard";
import { ScoreGauge } from "@/components/ScoreGauge";
import { getSessions, type InterviewSession } from "@/lib/store";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface DashboardPageProps {
  userId: string;
}

export default function DashboardPage({ userId }: DashboardPageProps) {
  const navigate = useNavigate();
  const sessions = useMemo(() => getSessions(userId), [userId]);

  const totalInterviews = sessions.length;
  const avgScore = totalInterviews ? Math.round(sessions.reduce((a, s) => a + s.finalScore, 0) / totalInterviews) : 0;
  const latestScore = sessions.length ? sessions[sessions.length - 1].finalScore : 0;

  const chartData = sessions.slice(-10).map((s, i) => ({
    name: `#${i + 1}`,
    score: s.finalScore,
  }));

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Dashboard</h2>
          <p className="text-sm text-muted-foreground">Track your interview performance</p>
        </div>
        <Button onClick={() => navigate("/interview")}>Start Interview</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard title="Total Interviews" value={totalInterviews} icon={BarChart3} />
        <MetricCard title="Average Score" value={avgScore} subtitle="/100" icon={Target} />
        <MetricCard title="Latest Score" value={latestScore} subtitle="/100" icon={TrendingUp} />
        <MetricCard title="Questions Answered" value={sessions.reduce((a, s) => a + s.responses.length, 0)} icon={Clock} />
      </div>

      {sessions.length > 0 && (
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Progress Over Time</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {sessions.length > 0 && (
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Recent Sessions</h3>
          <div className="space-y-3">
            {sessions.slice(-5).reverse().map((s) => (
              <button key={s.id} onClick={() => navigate(`/feedback/${s.id}`)} className="w-full flex items-center justify-between p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors text-left">
                <div>
                  <p className="text-sm font-medium text-foreground">{s.questions.length} Questions</p>
                  <p className="text-xs text-muted-foreground">{new Date(s.startTime).toLocaleDateString()}</p>
                </div>
                <ScoreGauge score={s.finalScore} size={50} />
              </button>
            ))}
          </div>
        </div>
      )}

      {sessions.length === 0 && (
        <div className="glass-card p-12 text-center">
          <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No interviews yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Start your first mock interview to see your progress here.</p>
          <Button onClick={() => navigate("/interview")}>Start Your First Interview</Button>
        </div>
      )}
    </div>
  );
}
