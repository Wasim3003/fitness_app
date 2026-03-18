"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Plus, Loader2, CheckCircle2 } from "lucide-react";

interface DailyLog {
  id: string;
  date: string;
  caloriesConsumed: number;
  waterIntake: number;
  steps: number;
  workout?: string;
  notes?: string;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const STREAK_TIPS = [
  "Log every day — even rest days count!",
  "Water is your secret weapon. Hit 2.5L daily.",
  "Consistency beats perfection. Never miss twice.",
  "Your streak is a promise to yourself. Keep it.",
  "Small logs lead to big transformations.",
];

export default function TrackerPage() {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [viewMonth, setViewMonth] = useState<Date | null>(null);
  const [form, setForm] = useState({ calories: "", water: "", steps: "", workout: "", notes: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const fetchLogs = useCallback(async () => {
    const res = await fetch("/api/logs/daily?limit=365");
    const data = await res.json();
    setLogs(data.logs || []);
  }, []);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setSelectedDate(today);
    setViewMonth(new Date());
    fetchLogs();
  }, [fetchLogs]);

  // When a date is selected, populate form
  useEffect(() => {
    const log = logs.find((l) => l.date === selectedDate);
    if (log) {
      setForm({
        calories: String(log.caloriesConsumed || ""),
        water: String(log.waterIntake || ""),
        steps: String(log.steps || ""),
        workout: log.workout || "",
        notes: log.notes || "",
      });
    } else {
      setForm({ calories: "", water: "", steps: "", workout: "", notes: "" });
    }
    setSaved(false);
  }, [selectedDate, logs]);

  const logDates = new Set(logs.map((l) => l.date));

  // Calendar grid
  const year = viewMonth?.getFullYear() || new Date().getFullYear();
  const month = viewMonth?.getMonth() ?? new Date().getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calCells = Array.from({ length: firstDay + daysInMonth }, (_, i) => {
    if (i < firstDay) return null;
    const day = i - firstDay + 1;
    const ds = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return ds;
  });

  async function handleSave() {
    if (!form.calories && !form.water) return;
    setSaving(true);
    await fetch("/api/logs/daily", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: selectedDate,
        caloriesConsumed: parseInt(form.calories) || 0,
        waterIntake: parseFloat(form.water) || 0,
        steps: parseInt(form.steps) || 0,
        workout: form.workout || null,
        notes: form.notes || null,
      }),
    });
    setSaving(false);
    setSaved(true);
    fetchLogs();
  }

  const todayStr = selectedDate;
  const tip = STREAK_TIPS[selectedDate ? new Date(selectedDate + "T00:00:00").getDay() % STREAK_TIPS.length : 0];

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="mb-8 animate-slide-up">
        <h1 className="text-2xl md:text-3xl font-black text-text">
          Consistency <span className="text-primary">Tracker</span>
        </h1>
        <p className="text-text-secondary text-sm mt-1">Click a day to log or update your data</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Calendar */}
        <div className="flex-[3] glass-card rounded-2xl p-6">
          {/* Month Nav */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setViewMonth(new Date(year, month - 1, 1))}
              className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-text-secondary hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <h2 className="font-bold text-text">
              {viewMonth?.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </h2>
            <button
              onClick={() => setViewMonth(new Date(year, month + 1, 1))}
              className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-text-secondary hover:text-primary transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Day headers */}
          <div className="flex gap-1 mb-2">
            {DAYS.map((d) => (
              <div key={d} className="flex-1 text-center text-xs text-text-secondary font-medium py-1">{d}</div>
            ))}
          </div>

          {/* Cells */}
          <div className="flex flex-wrap gap-1">
            {calCells.map((ds, i) => {
              if (!ds) return <div key={i} className="w-[calc(14.28%-4px)]" />;
              const isToday = ds === todayStr;
              const isSelected = ds === selectedDate;
              const hasLog = logDates.has(ds);
              const isFuture = ds > todayStr;

              return (
                <button
                  key={ds}
                  onClick={() => !isFuture && setSelectedDate(ds)}
                  disabled={isFuture}
                  className={`
                    w-[calc(14.28%-4px)] relative aspect-square rounded-lg text-xs font-medium transition-all
                    ${isFuture ? "opacity-25 cursor-not-allowed" : "cursor-pointer"}
                    ${isSelected ? "bg-primary text-white shadow-lg" : ""}
                    ${!isSelected && isToday ? "border border-primary text-primary" : ""}
                    ${!isSelected && !isToday ? "text-text-secondary hover:bg-white/5 hover:text-text" : ""}
                  `}
                >
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    {parseInt(ds.split("-")[2])}
                    {hasLog && !isSelected && (
                      <span className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border text-xs text-text-secondary">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary inline-block" />
              Logged
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full border border-primary inline-block" />
              Today
            </div>
          </div>
        </div>

        {/* Log Form */}
        <div className="flex-[2] space-y-4">
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-text">
                {new Date(selectedDate + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </h3>
              {logDates.has(selectedDate) && (
                <span className="flex items-center gap-1 text-xs text-green-400">
                  <CheckCircle2 className="w-3 h-3" /> Logged
                </span>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Calories (kcal)</label>
                <input
                  type="number"
                  className="input-dark text-sm py-2"
                  placeholder="e.g. 1800"
                  value={form.calories}
                  onChange={(e) => setForm((f) => ({ ...f, calories: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs text-text-secondary mb-1">Water (L)</label>
                <input
                  type="number"
                  step="0.1"
                  className="input-dark text-sm py-2"
                  placeholder="e.g. 2.0"
                  value={form.water}
                  onChange={(e) => setForm((f) => ({ ...f, water: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs text-text-secondary mb-1">Steps</label>
                <input
                  type="number"
                  className="input-dark text-sm py-2"
                  placeholder="e.g. 8500"
                  value={form.steps}
                  onChange={(e) => setForm((f) => ({ ...f, steps: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs text-text-secondary mb-1">Workout</label>
                <input
                  type="text"
                  className="input-dark text-sm py-2"
                  placeholder="e.g. HIIT, Upper body"
                  value={form.workout}
                  onChange={(e) => setForm((f) => ({ ...f, workout: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs text-text-secondary mb-1">Notes</label>
                <textarea
                  rows={2}
                  className="input-dark text-sm py-2 resize-none"
                  placeholder="How did you feel today?"
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                />
              </div>
              <button
                onClick={handleSave}
                disabled={saving || (!form.calories && !form.water && !form.steps)}
                className="w-full btn-orange py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <CheckCircle2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {saving ? "Saving…" : saved ? "Saved!" : "Save Entry"}
              </button>
            </div>
          </div>

          {/* Tip */}
          <div className="glass-card-orange rounded-2xl p-4">
            <p className="text-xs font-semibold text-primary mb-1">💡 Consistency Tip</p>
            <p className="text-sm text-text-secondary">{tip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
