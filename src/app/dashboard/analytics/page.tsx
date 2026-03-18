"use client";

import { useState, useEffect, useCallback } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";
import { TrendingDown, TrendingUp, Minus, Activity } from "lucide-react";
import {
  calculateBMR, calculateTDEE, calculateBMI, getBMICategory,
  calculateGoalCalories, type ActivityLevel, type GoalType
} from "@/lib/fitness";

interface DailyLog {
  date: string;
  caloriesConsumed: number;
  waterIntake: number;
}
interface WeightLog { date: string; weight: number; }
interface User {
  age?: number; gender?: string; height?: number; weight?: number;
  activityLevel?: string; goalType?: string;
}

type Period = "7D" | "30D" | "90D" | "1Y";
const PERIOD_DAYS: Record<Period, number> = { "7D": 7, "30D": 30, "90D": 90, "1Y": 365 };

export default function AnalyticsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [dailyLogs, setDailyLogs] = useState<DailyLog[]>([]);
  const [weightLogs, setWeightLogs] = useState<WeightLog[]>([]);
  const [period, setPeriod] = useState<Period>("30D");

  const fetchAll = useCallback(async () => {
    const [profileRes, dailyRes, weightRes] = await Promise.all([
      fetch("/api/user/profile"),
      fetch("/api/logs/daily?limit=365"),
      fetch("/api/logs/weight?limit=365"),
    ]);
    setUser((await profileRes.json()).user);
    setDailyLogs((await dailyRes.json()).logs || []);
    setWeightLogs((await weightRes.json()).logs || []);
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // Computed stats
  const bmr = user?.age && user?.gender && user?.weight && user?.height
    ? calculateBMR(user.gender, user.weight, user.height, user.age) : 0;
  const tdee = bmr ? calculateTDEE(bmr, (user?.activityLevel || "sedentary") as ActivityLevel) : 0;
  const target = tdee ? calculateGoalCalories(tdee, (user?.goalType || "maintain") as GoalType).recommended : 0;
  const bmi = user?.weight && user?.height ? calculateBMI(user.weight, user.height) : 0;
  const bmiCategory = bmi ? getBMICategory(bmi) : "";

  // Filter by period
  const days = PERIOD_DAYS[period];
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffStr = cutoff.toISOString().split("T")[0];

  const filteredDaily = dailyLogs.filter((l) => l.date >= cutoffStr);
  const filteredWeight = weightLogs.filter((l) => l.date >= cutoffStr);

  // Weight chart data
  const weightChartData = filteredWeight.map((l) => ({
    date: new Date(l.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    weight: l.weight,
  }));

  // Calorie balance chart
  const calChartData = filteredDaily.slice(-14).map((l) => ({
    date: new Date(l.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    consumed: l.caloriesConsumed,
    balance: l.caloriesConsumed - (target || 2000),
  }));

  // Weekly averages
  const weeklyData: { week: string; avgCal: number; avgWater: number; logged: number }[] = [];
  for (let w = 0; w < 4; w++) {
    const end = new Date(); end.setDate(end.getDate() - w * 7);
    const start = new Date(end); start.setDate(start.getDate() - 6);
    const endStr = end.toISOString().split("T")[0];
    const startStr = start.toISOString().split("T")[0];
    const week = dailyLogs.filter((l) => l.date >= startStr && l.date <= endStr);
    if (week.length > 0) {
      weeklyData.push({
        week: `${start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${end.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`,
        avgCal: Math.round(week.reduce((s, l) => s + l.caloriesConsumed, 0) / week.length),
        avgWater: parseFloat((week.reduce((s, l) => s + l.waterIntake, 0) / week.length).toFixed(1)),
        logged: week.length,
      });
    }
  }

  const weightTrend = filteredWeight.length >= 2
    ? filteredWeight[filteredWeight.length - 1].weight - filteredWeight[0].weight : 0;

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-8 animate-slide-up">
        <h1 className="text-2xl md:text-3xl font-black text-text">
          Analytics <span className="text-primary">Dashboard</span>
        </h1>
        <p className="text-text-secondary text-sm mt-1">Your body composition & nutrition data</p>
      </div>

      {/* Period filter */}
      <div className="flex gap-2 mb-6">
        {(["7D", "30D", "90D", "1Y"] as Period[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              period === p ? "bg-primary text-white" : "glass-card text-text-secondary hover:text-text"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Stats row */}
      <div className="flex flex-col md:flex-row flex-wrap gap-4 mb-6 stagger-children">
        {[
          { label: "BMR", value: bmr ? `${bmr.toLocaleString()} kcal` : "—", icon: Activity, color: "text-orange-400" },
          { label: "TDEE", value: tdee ? `${tdee.toLocaleString()} kcal` : "—", icon: TrendingUp, color: "text-blue-400" },
          {
            label: "BMI",
            value: bmi ? bmi.toFixed(1) : "—",
            sub: bmiCategory,
            icon: Minus,
            color: bmi < 18.5 || bmi >= 30 ? "text-red-400" : bmi >= 25 ? "text-yellow-400" : "text-green-400",
          },
          {
            label: "Weight Trend",
            value: weightTrend ? `${weightTrend > 0 ? "+" : ""}${weightTrend.toFixed(1)} kg` : "—",
            icon: weightTrend < 0 ? TrendingDown : TrendingUp,
            color: weightTrend < 0 ? "text-green-400" : weightTrend > 0 ? "text-orange-400" : "text-text-secondary",
          },
        ].map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} className="flex-1 min-w-[150px] md:min-w-[200px] glass-card rounded-2xl p-5 animate-slide-up">
            <p className="text-xs text-text-secondary mb-2 uppercase tracking-wider">{label}</p>
            <p className={`text-2xl font-black ${color}`}>{value}</p>
            {sub && <p className="text-xs text-text-secondary mt-0.5">{sub}</p>}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6 mb-6 w-full">
        {/* Weight Trend Chart */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-bold text-text mb-4">Weight Trend</h2>
          <div className="w-full flex-1">
          {weightChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weightChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fill: "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fill: "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false} domain={["auto", "auto"]} unit=" kg" />
                <Tooltip
                  contentStyle={{ background: "#22130D", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", color: "#f5f5f5" }}
                  formatter={(v: unknown) => [`${Number(v)} kg`, "Weight"]}
                />
                <Line type="monotone" dataKey="weight" stroke="#FF7A1A" strokeWidth={2} dot={{ fill: "#FF7A1A", r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-text-secondary text-sm">
              No weight data yet. Log your weight on the dashboard.
            </div>
          )}
          </div>
        </div>

        {/* Calorie Balance */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="font-bold text-text mb-4">Calorie Balance (Last 14 Days)</h2>
          <div className="w-full flex-1">
          {calChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={calChartData} barSize={16}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fill: "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fill: "#9ca3af", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#22130D", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", color: "#f5f5f5" }}
                  formatter={(v: unknown) => { const n = Number(v); return [`${n > 0 ? "+" : ""}${n} kcal`, "Balance"]; }}
                  cursor={{ fill: "rgba(255,122,26,0.05)" }}
                />
                <ReferenceLine y={0} stroke="#FF7A1A" strokeOpacity={0.5} strokeDasharray="4 4" />
                <Bar dataKey="balance" radius={[4, 4, 0, 0]} fill="rgba(255,122,26,0.4)" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-text-secondary text-sm">
              No daily logs yet. Start tracking your calories.
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Weekly averages table */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-bold text-text mb-4">Weekly Summary</h2>
        {weeklyData.length > 0 ? (
          <div className="flex flex-col gap-4">
            {/* Desktop Table Header (hidden on mobile) */}
            <div className="hidden md:flex text-sm border-b border-border pb-2 text-text-secondary font-medium px-4">
              <div className="flex-[2]">Week</div>
              <div className="flex-1 text-right">Avg Calories</div>
              <div className="flex-1 text-right">Avg Water</div>
              <div className="flex-1 text-right">Days Logged</div>
            </div>
            
            {weeklyData.map((row, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center bg-white/5 md:bg-transparent rounded-xl md:rounded-none p-4 md:p-0 md:py-3 border border-border md:border-0 md:border-b last:border-0 gap-3 md:gap-0 hover:bg-white/5 transition-colors">
                <div className="flex-[2] flex justify-between md:block">
                  <span className="md:hidden text-xs text-text-secondary font-medium">Date Range</span>
                  <span className="text-text text-sm font-semibold md:font-normal">{row.week}</span>
                </div>
                
                <div className="flex-1 flex justify-between md:justify-end items-center md:px-4">
                  <span className="md:hidden text-xs text-text-secondary">Avg Calories</span>
                  <span className="text-primary font-semibold text-lg md:text-sm">{row.avgCal.toLocaleString()} <span className="text-xs text-text-secondary md:hidden">kcal</span></span>
                </div>
                
                <div className="flex-1 flex justify-between md:justify-end items-center md:px-4">
                  <span className="md:hidden text-xs text-text-secondary">Avg Water</span>
                  <span className="text-blue-400 font-medium text-lg md:text-sm">{row.avgWater}L</span>
                </div>
                
                <div className="flex-1 flex justify-between md:justify-end items-center md:pl-4">
                  <span className="md:hidden text-xs text-text-secondary">Status</span>
                  <span className={`px-2.5 py-1 md:px-2 md:py-0.5 rounded-full text-xs font-bold ${row.logged >= 5 ? "bg-green-500/15 text-green-400" : row.logged >= 3 ? "bg-yellow-500/15 text-yellow-400" : "bg-red-500/15 text-red-400"}`}>
                    {row.logged}/7 Days
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-text-secondary text-sm">No data available yet. Start logging daily!</p>
        )}
      </div>
    </div>
  );
}
