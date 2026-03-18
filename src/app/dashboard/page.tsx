"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Flame, Droplets, Zap, TrendingUp, Plus, Scale } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";
import {
  calculateBMR, calculateTDEE, calculateGoalCalories,
  type ActivityLevel, type GoalType
} from "@/lib/fitness";

interface User {
  name?: string;
  age?: number;
  gender?: string;
  height?: number;
  weight?: number;
  activityLevel?: string;
  goalType?: string;
}

interface DailyLog {
  id: string;
  date: string;
  caloriesConsumed: number;
  waterIntake: number;
  steps: number;
  workout?: string;
}

interface LogFormState {
  calories: string;
  water: string;
  steps: string;
  workout: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [todayLog, setTodayLog] = useState<DailyLog | null>(null);
  const [form, setForm] = useState<LogFormState>({ calories: "", water: "", steps: "", workout: "" });
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [today, setToday] = useState<string>("");

  const fetchData = useCallback(async () => {
    const [profileRes, logsRes] = await Promise.all([
      fetch("/api/user/profile"),
      fetch("/api/logs/daily?limit=30"),
    ]);
    const profileData = await profileRes.json();
    const logsData = await logsRes.json();

    setUser(profileData.user);
    setLogs(logsData.logs || []);
    const tl = (logsData.logs || []).find((l: DailyLog) => l.date === today) || null;
    setTodayLog(tl);
    if (tl) {
      setForm({
        calories: String(tl.caloriesConsumed || ""),
        water: String(tl.waterIntake || ""),
        steps: String(tl.steps || ""),
        workout: tl.workout || "",
      });
    }
  }, [today]);

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => { 
    if (today) fetchData(); 
  }, [today, fetchData]);

  // Compute stats
  let calorieTarget = 2000;
  let bmr = 0;
  if (user?.age && user?.gender && user?.weight && user?.height) {
    bmr = calculateBMR(user.gender, user.weight, user.height, user.age);
    const tdee = calculateTDEE(bmr, (user.activityLevel || "sedentary") as ActivityLevel);
    const goalCals = calculateGoalCalories(tdee, (user.goalType || "maintain") as GoalType);
    calorieTarget = goalCals.recommended;
  }

  const caloriesConsumed = todayLog?.caloriesConsumed ?? 0;
  const waterIntake = todayLog?.waterIntake ?? 0;
  const steps = todayLog?.steps ?? 0;

  // Streak
  const logDates = new Set(logs.map((l) => l.date));
  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  while (true) {
    const ds = cursor.toISOString().split("T")[0];
    if (logDates.has(ds)) { streak++; cursor.setDate(cursor.getDate() - 1); }
    else break;
  }

  // Chart data — last 7 days
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split("T")[0];
    const log = logs.find((l) => l.date === dateStr);
    return {
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      calories: log?.caloriesConsumed ?? 0,
      target: calorieTarget,
    };
  });

  async function handleSave() {
    if (!form.calories && !form.water && !form.steps) return;
    setSaving(true);
    await fetch("/api/logs/daily", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: today,
        caloriesConsumed: parseInt(form.calories) || 0,
        waterIntake: parseFloat(form.water) || 0,
        steps: parseInt(form.steps) || 0,
        workout: form.workout || null,
      }),
    });
    setSaving(false);
    setShowForm(false);
    fetchData();
  }

  const caloriePct = calorieTarget > 0 ? Math.min(100, Math.round((caloriesConsumed / calorieTarget) * 100)) : 0;
  const waterPct = Math.min(100, Math.round((waterIntake / 2.5) * 100));

  const todayFormatted = useMemo(() => {
    if (!today) return "";
    return new Date(today + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }, [today]);

  const todayShort = useMemo(() => {
    if (!today) return "";
    return new Date(today + "T00:00:00").toLocaleDateString("en-US", { weekday: "short" });
  }, [today]);

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8 animate-slide-up">
        <h1 className="text-2xl md:text-3xl font-black text-text">
          Welcome back, <span className="text-primary">{user?.name?.split(" ")[0] ?? "Athlete"}</span> 👋
        </h1>
        <p className="text-text-secondary text-sm mt-1">
          {todayFormatted}
        </p>
      </div>

      {/* Stat Cards */}
      <div className="flex flex-col md:flex-row flex-wrap gap-8 mb-12 stagger-children">
        {/* Calories */}
        <div className="flex-1 min-w-[240px] glass-card rounded-2xl p-8 animate-slide-up hover:border-primary/20 transition-all">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wider mb-2">Calories</p>
              <p className="text-3xl font-black text-text">{caloriesConsumed.toLocaleString()}</p>
              <p className="text-xs text-text-secondary mt-1">/ {calorieTarget.toLocaleString()} kcal</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <Flame className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="progress-bar mb-3">
            <div className="progress-fill" style={{ width: `${caloriePct}%` }} />
          </div>
          <p className="text-xs text-text-secondary">{caloriePct}% of daily goal</p>
        </div>

        {/* Water */}
        <div className="flex-1 min-w-[240px] glass-card rounded-2xl p-8 animate-slide-up hover:border-primary/20 transition-all">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wider mb-2">Water</p>
              <p className="text-3xl font-black text-text">{waterIntake.toFixed(1)}L</p>
              <p className="text-xs text-text-secondary mt-1">/ 2.5 Liters</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Droplets className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="progress-bar mb-3">
            <div className="progress-fill" style={{ width: `${waterPct}%`, background: "linear-gradient(90deg,#3b82f6,#60a5fa)" }} />
          </div>
          <p className="text-xs text-text-secondary">{waterPct}% hydrated</p>
        </div>

        {/* Streak */}
        <div className="flex-1 min-w-[240px] glass-card rounded-2xl p-8 animate-slide-up hover:border-primary/20 transition-all">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wider mb-2">Streak</p>
              <p className="text-3xl font-black text-primary">{streak} Days</p>
              <p className="text-xs text-text-secondary mt-1">Keep it alive!</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary animate-streak-glow" />
            </div>
          </div>
          <div className="flex gap-1.5">
            {Array.from({ length: 7 }, (_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (6 - i));
              const ds = d.toISOString().split("T")[0];
              return (
                <div key={i} className={`streak-dot w-3 h-3 ${logDates.has(ds) ? "" : "inactive"}`} />
              );
            })}
          </div>
        </div>

        {/* Steps */}
        <div className="flex-1 min-w-[240px] glass-card rounded-2xl p-8 animate-slide-up hover:border-primary/20 transition-all">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs text-text-secondary font-medium uppercase tracking-wider mb-2">Steps</p>
              <p className="text-3xl font-black text-text">{steps.toLocaleString()}</p>
              <p className="text-xs text-text-secondary mt-1">/ 10,000 goal</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="progress-bar mb-3">
            <div className="progress-fill" style={{ width: `${Math.min(100, (steps / 10000) * 100)}%`, background: "linear-gradient(90deg,#16a34a,#4ade80)" }} />
          </div>
          <p className="text-xs text-text-secondary">{Math.round((steps / 10000) * 100)}% of goal</p>
        </div>
      </div>

      {/* Chart + Quick Log */}
      <div className="flex flex-col lg:flex-row gap-8 mb-10 w-full">
        {/* Bar Chart */}
        <div className="flex-[2] glass-card rounded-2xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-text">7-Day Calorie Overview</h2>
            <span className="text-xs text-text-secondary bg-white/5 px-3 py-1.5 rounded-full border border-white/5">Trend Analysis</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(42,24,0,0.5)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip
                contentStyle={{ background: "#111", border: "1px solid #2a1800", borderRadius: "12px", color: "#f5f5f5", padding: "12px" }}
                cursor={{ fill: "rgba(249,115,22,0.05)" }}
              />
              <Bar dataKey="calories" radius={[8, 8, 0, 0]} name="Calories">
                {chartData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.day === todayShort
                      ? "#f97316" : "rgba(249,115,22,0.2)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Log */}
        <div className="flex-1 glass-card rounded-2xl p-8 flex flex-col min-w-[320px]">
          <h2 className="text-lg font-bold text-text mb-6">Quick Log Today</h2>
          {!showForm ? (
            <div className="flex flex-col gap-6 flex-1">
              <button
                onClick={() => setShowForm(true)}
                className="btn-orange py-4 rounded-xl flex items-center justify-center gap-3 text-sm font-bold shadow-lg shadow-primary/10 transition-all hover:scale-[1.02]"
              >
                <Plus className="w-5 h-5" />
                {todayLog ? "Update Today's Log" : "Log Today's Progress"}
              </button>
              {todayLog && (
                <div className="mt-2 space-y-4">
                  <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-sm text-text-secondary">Calories consumed</span>
                    <span className="text-lg font-black text-primary">{todayLog.caloriesConsumed} kcal</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-sm text-text-secondary">Water intake</span>
                    <span className="text-lg font-black text-blue-400">{todayLog.waterIntake}L</span>
                  </div>
                  {todayLog.workout && (
                    <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="text-sm text-text-secondary">Workout session</span>
                      <span className="text-base font-bold text-text">{todayLog.workout}</span>
                    </div>
                  )}
                </div>
              )}
              {!todayLog && (
                <div className="flex-1 flex items-center justify-center opacity-40">
                  <div className="text-center">
                    <Scale className="w-12 h-12 text-text-secondary mx-auto mb-3" />
                    <p className="text-sm text-text-secondary">Waiting for your first entry...</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-5 flex-1 animate-slide-up">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-text-secondary font-bold uppercase tracking-wider mb-2">Calories (kcal)</label>
                  <input
                    type="number"
                    className="input-dark text-base py-3 px-4"
                    placeholder="e.g. 1800"
                    value={form.calories}
                    onChange={(e) => setForm((f) => ({ ...f, calories: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-secondary font-bold uppercase tracking-wider mb-2">Water (L)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="input-dark text-base py-3 px-4"
                    placeholder="e.g. 2.0"
                    value={form.water}
                    onChange={(e) => setForm((f) => ({ ...f, water: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-secondary font-bold uppercase tracking-wider mb-2">Steps</label>
                  <input
                    type="number"
                    className="input-dark text-base py-3 px-4"
                    placeholder="e.g. 8500"
                    value={form.steps}
                    onChange={(e) => setForm((f) => ({ ...f, steps: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-secondary font-bold uppercase tracking-wider mb-2">Workout Description</label>
                  <input
                    type="text"
                    className="input-dark text-base py-3 px-4"
                    placeholder="e.g. Leg Day + Cardio"
                    value={form.workout}
                    onChange={(e) => setForm((f) => ({ ...f, workout: e.target.value }))}
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-auto pt-4">
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3.5 rounded-xl border-2 border-white/5 text-text-secondary text-sm font-bold hover:border-white/10 hover:text-text transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 btn-orange py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20"
                >
                  {saving ? "Saving…" : "Save Log"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* BMR info bar */}
      {bmr > 0 && (
        <div className="glass-card-orange rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between animate-glow-pulse">
          <div className="flex flex-wrap gap-12 items-center">
            {[
              { label: "BMR", value: `${bmr.toLocaleString()} kcal`, desc: "Base metabolism" },
              { label: "TDEE", value: `${calculateTDEE(bmr, (user?.activityLevel || "sedentary") as ActivityLevel).toLocaleString()} kcal`, desc: "Maintenance" },
              { label: "Target", value: `${calorieTarget.toLocaleString()} kcal`, desc: `Goal: ${user?.goalType ?? "maintain"}` },
            ].map(({ label, value, desc }) => (
              <div key={label} className="min-w-[140px]">
                <p className="text-xs text-text-secondary font-bold uppercase tracking-widest mb-1.5 opacity-70">{label}</p>
                <p className="text-2xl font-black text-primary tracking-tight">{value}</p>
                <p className="text-xs text-text-secondary mt-1">{desc}</p>
              </div>
            ))}
          </div>
          <div className="hidden xl:block h-12 w-[2px] bg-primary/20 rounded-full" />
          <div className="flex-1 max-w-[200px] hidden md:block">
            <p className="text-[10px] text-text-secondary italic leading-relaxed">
              Based on the <strong className="text-primary">Mifflin-St Jeor</strong> formula for elite accuracy.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
