"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Bot, Send, Zap, Loader2 } from "lucide-react";
import {
  calculateBMR, calculateTDEE, calculateGoalCalories,
  calculateStreak, getWeeklyConsistencyScore,
  type ActivityLevel, type GoalType
} from "@/lib/fitness";

interface Message { role: "user" | "coach"; text: string; }

interface UserData {
  name?: string;
  age?: number;
  gender?: string;
  height?: number;
  weight?: number;
  activityLevel?: string;
  goalType?: string;
}

interface DailyLogEntry { date: string; caloriesConsumed: number; }

function generateCoachResponse(
  input: string,
  user: UserData | null,
  logs: DailyLogEntry[],
  calorieTarget: number,
  streak: number,
  consistency: number,
  todayDateStr: string
): string {
  const q = input.toLowerCase();
  const name = user?.name?.split(" ")[0] ?? "Athlete";
  const goal = user?.goalType ?? "maintain";
  const todayLog = logs.find((l) => l.date === todayDateStr);
  const todayCalories = todayLog?.caloriesConsumed ?? 0;

  if (q.includes("calorie") || q.includes("calories")) {
    if (todayCalories === 0)
      return `Hey ${name}! You haven't logged any calories today yet. Your target is **${calorieTarget.toLocaleString()} kcal**. Head to the Tracker page to log your meals!`;
    const diff = todayCalories - calorieTarget;
    if (diff > 200)
      return `You've consumed **${todayCalories.toLocaleString()} kcal** today — that's ${diff} kcal above your target of ${calorieTarget.toLocaleString()}. If you're trying to ${goal}, consider lighter meals for the rest of the day.`;
    if (diff < -200)
      return `You're at **${todayCalories.toLocaleString()} kcal** — ${Math.abs(diff)} kcal below your ${calorieTarget.toLocaleString()} target. Great progress! Make sure to eat enough to support your workouts.`;
    return `You're right on track at **${todayCalories.toLocaleString()} kcal** (target: ${calorieTarget.toLocaleString()}). Keep it up, ${name}! 🔥`;
  }

  if (q.includes("streak")) {
    if (streak === 0)
      return `Your streak is at 0 right now. Don't worry — every champion has a comeback! Log today's data to start a new streak. You've got this, ${name}!`;
    if (streak >= 7)
      return `🔥 Amazing! You're on a **${streak}-day streak**! That kind of consistency is what separates the best from the rest. Keep logging every day!`;
    return `You're on a **${streak}-day streak** — solid work! Log today to keep it alive. Aim for 7 days for the weekly bonus dopamine hit! 💪`;
  }

  if (q.includes("weight") || q.includes("progress")) {
    if (!user?.weight) return `I don't have your current weight on file. Go to Settings to update your profile!`;
    return `Your current tracked weight is **${user.weight} kg**. For ${goal === "cut" ? "fat loss" : goal === "bulk" ? "muscle gain" : "maintenance"}, consistency over weeks is what matters. Log weekly weigh-ins on the Analytics page to see your trend.`;
  }

  if (q.includes("workout") || q.includes("exercise") || q.includes("training")) {
    const plans: Record<string, string> = {
      cut: "5 days/week: 3 strength + 2 HIIT. This preserves muscle while maximizing fat burn.",
      bulk: "5 days/week: 4 strength + 1 active recovery. Focus on progressive overload.",
      maintain: "4 days/week: 2 strength + 1 cardio + 1 HIIT. Balance is key.",
    };
    return `For your **${goal}** goal, I recommend: ${plans[goal] ?? plans.maintain} Check the Workouts page for your full weekly plan!`;
  }

  if (q.includes("water") || q.includes("hydration") || q.includes("hydrate")) {
    return `Aim for **2.5L of water daily**. Hydration boosts metabolism, improves workout performance, and helps with hunger control — especially important for ${goal === "cut" ? "cutting" : "your goals"}. Consider keeping a water bottle nearby!`;
  }

  if (q.includes("bmr") || q.includes("tdee") || q.includes("metabolism")) {
    const bmr = user?.age && user?.gender && user?.weight && user?.height
      ? calculateBMR(user.gender, user.weight, user.height, user.age) : null;
    if (!bmr) return `I need your profile details to calculate BMR. Go to Settings to fill in your age, gender, height, and weight.`;
    const tdee = calculateTDEE(bmr, (user?.activityLevel || "sedentary") as ActivityLevel);
    return `Your **BMR is ${bmr.toLocaleString()} kcal/day** — the energy your body burns at complete rest. With your activity level, your **TDEE is ${tdee.toLocaleString()} kcal/day**. Your calorie target of **${calorieTarget.toLocaleString()} kcal** is calibrated for your ${goal} goal.`;
  }

  if (q.includes("consistency") || q.includes("how am i doing")) {
    return `Your weekly consistency score is **${consistency}%** (${Math.round(consistency * 7 / 100)}/7 days logged). ${consistency >= 80 ? "Outstanding! 🌟 Elite performers log every single day." : consistency >= 50 ? "Good progress! Try to log every day this week." : "Let's pick it up! Daily logging is the #1 habit of successful transformations."}`;
  }

  if (q.includes("tip") || q.includes("advice") || q.includes("help") || q.includes("suggest")) {
    const tips = [
      `🥗 For ${goal === "cut" ? "fat loss" : "your goal"}, prioritize **high-protein foods** (chicken, eggs, Greek yogurt) — they keep you full and preserve muscle.`,
      `💤 Sleep 7-9 hours. Growth hormone is released during deep sleep — it's literally free gains.`,
      `📱 Log meals immediately after eating. Delayed logging leads to forgetting, which tanks your accuracy.`,
      `🏋️ Track progressive overload: add small weight or reps each week to ensure muscle growth.`,
      `📅 Weigh yourself at the same time each morning (after bathroom, before eating) for accurate trends.`,
    ];
    // Use deterministic selection based on date to avoid hydration mismatch
    const tipIndex = (todayDateStr.split("").reduce((a, b) => a + b.charCodeAt(0), 0)) % tips.length;
    return tips[tipIndex];
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return `Hey ${name}! 👋 I'm your AI fitness coach. Ask me anything about your calories, streak, workouts, BMR, hydration, or progress. I'm here to help you crush your **${goal}** goals!`;
  }

  return `Great question, ${name}! I can help you with: **calories**, **streaks**, **workouts**, **hydration**, **BMR/TDEE**, **consistency**, or general **fitness tips**. What would you like to know?`;
}

const SUGGESTIONS = [
  "How are my calories today?",
  "What's my current streak?",
  "Give me a workout tip",
  "Explain my BMR and TDEE",
  "How is my consistency?",
  "What should I eat for my goal?",
];

export default function CoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "coach", text: "Hey! I'm your AI Fitness Coach 🤖⚡ I know your profile, goals, and daily logs. Ask me anything!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [logs, setLogs] = useState<DailyLogEntry[]>([]);
  const [today, setToday] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const fetchData = useCallback(async () => {
    const [profileRes, logsRes] = await Promise.all([
      fetch("/api/user/profile"),
      fetch("/api/logs/daily?limit=30"),
    ]);
    setUserData((await profileRes.json()).user);
    setLogs((await logsRes.json()).logs || []);
  }, []);

  useEffect(() => { 
    setToday(new Date().toISOString().split("T")[0]);
    fetchData(); 
  }, [fetchData]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const calorieTarget = (() => {
    if (!userData?.age || !userData?.gender || !userData?.weight || !userData?.height) return 2000;
    const bmr = calculateBMR(userData.gender, userData.weight, userData.height, userData.age);
    const tdee = calculateTDEE(bmr, (userData.activityLevel || "sedentary") as ActivityLevel);
    return calculateGoalCalories(tdee, (userData.goalType || "maintain") as GoalType).recommended;
  })();

  const streak = calculateStreak(logs);
  const consistency = getWeeklyConsistencyScore(logs);

  function sendMessage(text?: string) {
    const q = text || input.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const response = generateCoachResponse(q, userData, logs, calorieTarget, streak, consistency, today);
      setMessages((m) => [...m, { role: "coach", text: response }]);
      setLoading(false);
    }, 800);
  }

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto flex flex-col h-[calc(100vh-2rem)]">
      <div className="mb-6 animate-slide-up flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center animate-glow-pulse">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-black text-text">AI Fitness Coach</h1>
            <p className="text-xs text-text-secondary">Context-aware • Personalized • Always on</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400">Online</span>
          </div>
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 glass-card rounded-2xl p-4 overflow-y-auto mb-4 space-y-4 min-h-0">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === "coach" ? "bg-primary/10" : "bg-white/10"}`}>
              {msg.role === "coach" ? <Bot className="w-4 h-4 text-primary" /> : <Zap className="w-4 h-4 text-text-secondary" />}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "coach"
                  ? "bg-white/5 text-text rounded-tl-none"
                  : "bg-primary text-white rounded-tr-none"
              }`}
              dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }}
            />
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary" />
            </div>
            <div className="bg-white/5 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-primary animate-spin" />
              <span className="text-xs text-text-secondary">Thinking…</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="flex gap-2 overflow-x-auto pb-2 flex-shrink-0 mb-3 scrollbar-hide">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => sendMessage(s)}
            className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full glass-card text-text-secondary hover:text-primary hover:border-primary/30 transition-all"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-3 flex-shrink-0">
        <input
          type="text"
          className="input-dark flex-1"
          placeholder="Ask your coach anything…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim() || loading}
          className="btn-orange w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
