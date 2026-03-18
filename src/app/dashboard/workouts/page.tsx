"use client";

import { useState, useEffect, useCallback } from "react";
import { Dumbbell, Flame, Wind, Zap, Heart, CheckCircle2, Loader2, Plus } from "lucide-react";
import { getWorkoutRecommendation, type GoalType } from "@/lib/fitness";

interface WorkoutLog {
  id: string;
  date: string;
  type: string;
  duration: number;
  notes?: string;
}

const WORKOUT_TYPE_ICONS: Record<string, React.ReactNode> = {
  strength: <Dumbbell className="w-5 h-5" />,
  cardio: <Wind className="w-5 h-5" />,
  hiit: <Flame className="w-5 h-5" />,
  flexibility: <Heart className="w-5 h-5" />,
  rest: <Zap className="w-5 h-5" />,
};
const WORKOUT_TYPE_COLORS: Record<string, string> = {
  strength: "text-orange-400 bg-orange-500/10",
  cardio: "text-blue-400 bg-blue-500/10",
  hiit: "text-red-400 bg-red-500/10",
  flexibility: "text-green-400 bg-green-500/10",
  rest: "text-gray-400 bg-gray-500/10",
};

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function WorkoutsPage() {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [goalType, setGoalType] = useState<GoalType>("maintain");
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], type: "strength", duration: "", notes: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const fetchData = useCallback(async () => {
    const [profileRes, workoutsRes] = await Promise.all([
      fetch("/api/user/profile"),
      fetch("/api/logs/workout?limit=30"),
    ]);
    const profile = await profileRes.json();
    if (profile.user?.goalType) setGoalType(profile.user.goalType as GoalType);
    setLogs((await workoutsRes.json()).logs || []);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Weekly plan
  const weekPlan = WEEK_DAYS.map((day, i) => {
    const dayNum = i + 1; // Mon=1
    const rec = getWorkoutRecommendation(goalType, dayNum === 7 ? 0 : dayNum);
    return { day, rec };
  });

  async function handleLog() {
    if (!form.duration) return;
    setSaving(true);
    await fetch("/api/logs/workout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: form.date, type: form.type, duration: parseInt(form.duration), notes: form.notes }),
    });
    setSaving(false);
    setSaved(true);
    fetchData();
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-8 animate-slide-up">
        <h1 className="text-2xl md:text-3xl font-black text-text">
          Workout <span className="text-primary">Plan</span>
        </h1>
        <p className="text-text-secondary text-sm mt-1">
          Your personalized weekly plan for&nbsp;
          <span className="text-primary font-semibold capitalize">{goalType}</span>
        </p>
      </div>

      {/* Weekly plan */}
      <div className="flex flex-wrap gap-3 mb-8">
        {weekPlan.map(({ day, rec }) => {
          const colorClass = WORKOUT_TYPE_COLORS[rec.type] || "text-text-secondary bg-white/5";
          const isToday = new Date().getDay() === (WEEK_DAYS.indexOf(day) + 1) % 7;
          return (
            <div
              key={day}
              className={`flex-1 min-w-[120px] lg:min-w-[0px] glass-card rounded-xl p-3 flex flex-col gap-2 transition-all ${isToday ? "border-primary/30 shadow-orange-sm" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${isToday ? "text-primary" : "text-text-secondary"}`}>{day}</span>
                {isToday && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/20 text-primary font-bold">Today</span>}
              </div>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass}`}>
                {WORKOUT_TYPE_ICONS[rec.type]}
              </div>
              <p className="text-xs font-semibold text-text leading-tight">{rec.name}</p>
              {rec.duration > 0 && (
                <p className="text-[10px] text-text-secondary">{rec.duration} min</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Log form */}
        <div className="flex-[2] glass-card rounded-2xl p-6">
          <h2 className="font-bold text-text mb-4">Log a Workout</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">Date</label>
              <input
                type="date"
                className="input-dark text-sm py-2"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">Type</label>
              <select
                className="input-dark text-sm py-2"
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
              >
                <option value="strength">Strength</option>
                <option value="cardio">Cardio</option>
                <option value="hiit">HIIT</option>
                <option value="flexibility">Flexibility</option>
                <option value="rest">Rest</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">Duration (min)</label>
              <input
                type="number"
                className="input-dark text-sm py-2"
                placeholder="e.g. 45"
                value={form.duration}
                onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-xs text-text-secondary mb-1">Notes (optional)</label>
              <input
                type="text"
                className="input-dark text-sm py-2"
                placeholder="How was the session?"
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              />
            </div>
            <button
              onClick={handleLog}
              disabled={saving || !form.duration}
              className="w-full btn-orange py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <CheckCircle2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {saving ? "Logging…" : saved ? "Logged!" : "Log Workout"}
            </button>
          </div>
        </div>

        {/* Recent logs */}
        <div className="flex-[3] glass-card rounded-2xl p-6">
          <h2 className="font-bold text-text mb-4">Recent Workouts</h2>
          {logs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-text-secondary">
              <Dumbbell className="w-10 h-10 mb-3 opacity-20" />
              <p className="text-sm">No workouts logged yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {logs.slice(0, 8).map((log) => {
                const colorClass = WORKOUT_TYPE_COLORS[log.type] || "text-text-secondary bg-white/5";
                return (
                  <div key={log.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                      {WORKOUT_TYPE_ICONS[log.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-text capitalize">{log.type}</p>
                      {log.notes && <p className="text-xs text-text-secondary truncate">{log.notes}</p>}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm text-primary font-semibold">{log.duration} min</p>
                      <p className="text-xs text-text-secondary">
                        {new Date(log.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
