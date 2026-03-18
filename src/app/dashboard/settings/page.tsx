"use client";

import { useState, useEffect, useCallback } from "react";
import { User, Target, Activity, Loader2, CheckCircle2, Save } from "lucide-react";
import {
  calculateBMR, calculateTDEE, calculateGoalCalories,
  calculateBMI, getBMICategory, ACTIVITY_LABELS,
  type ActivityLevel, type GoalType
} from "@/lib/fitness";

interface UserProfile {
  name?: string;
  email?: string;
  age?: number;
  gender?: string;
  height?: number;
  weight?: number;
  activityLevel?: string;
  goalType?: string;
}

export default function SettingsPage() {
  const [profile, setProfile] = useState<UserProfile>({});
  const [form, setForm] = useState<UserProfile>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const fetchProfile = useCallback(async () => {
    const res = await fetch("/api/user/profile");
    const data = await res.json();
    setProfile(data.user || {});
    setForm(data.user || {});
  }, []);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  // Live computed stats from form
  const bmr = form.age && form.gender && form.weight && form.height
    ? calculateBMR(form.gender, form.weight, form.height, form.age) : 0;
  const tdee = bmr ? calculateTDEE(bmr, (form.activityLevel || "sedentary") as ActivityLevel) : 0;
  const targetCals = tdee ? calculateGoalCalories(tdee, (form.goalType || "maintain") as GoalType).recommended : 0;
  const bmi = form.weight && form.height ? calculateBMI(form.weight, form.height) : 0;

  async function handleSave() {
    setSaving(true);
    await fetch("/api/user/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setSaved(true);
    fetchProfile();
    setTimeout(() => setSaved(false), 3000);
  }

  const field = (label: string, key: keyof UserProfile, type = "text", placeholder = "") => (
    <div>
      <label className="block text-xs text-text-secondary mb-1">{label}</label>
      <input
        type={type}
        className="input-dark text-sm py-2"
        placeholder={placeholder}
        value={form[key] !== undefined && form[key] !== null ? String(form[key]) : ""}
        onChange={(e) => setForm((f) => ({ ...f, [key]: type === "number" ? (e.target.value === "" ? undefined : Number(e.target.value)) : e.target.value }))}
      />
    </div>
  );

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <div className="mb-12 animate-slide-up">
        <h1 className="text-3xl md:text-4xl font-black text-text tracking-tight">
          Profile & <span className="text-primary">Settings</span>
        </h1>
        <p className="text-text-secondary text-base mt-2">Update your metrics to keep your calculations accurate</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* Form */}
        <div className="flex-1 w-full space-y-8">
          {/* Personal Info */}
          <div className="glass-card rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold text-text">Personal Info</h2>
            </div>
            <div className="flex flex-wrap gap-6">
              <div className="flex-1 min-w-[240px]">
                {field("Full Name", "name", "text", "Your name")}
              </div>
              <div className="w-32">
                {field("Age", "age", "number", "28")}
              </div>
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs text-text-secondary mb-1">Gender</label>
                <select
                  className="input-dark text-sm py-2"
                  value={form.gender || ""}
                  onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))}
                >
                  <option value="">Select…</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>
          </div>

          {/* Body Metrics */}
          <div className="glass-card rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold text-text">Body Metrics</h2>
            </div>
            <div className="flex flex-wrap gap-6">
              <div className="flex-1 min-w-[180px]">
                {field("Height (cm)", "height", "number", "e.g. 175")}
              </div>
              <div className="flex-1 min-w-[180px]">
                {field("Current Weight (kg)", "weight", "number", "e.g. 70")}
              </div>
            </div>
          </div>

          {/* Goals */}
          <div className="glass-card rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold text-text">Goals & Activity</h2>
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Activity Level</label>
                <select
                  className="input-dark text-sm py-2.5"
                  value={form.activityLevel || ""}
                  onChange={(e) => setForm((f) => ({ ...f, activityLevel: e.target.value }))}
                >
                  <option value="">Select your typical activity level…</option>
                  {Object.entries(ACTIVITY_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-text-secondary mb-2">Primary Goal</label>
                <div className="flex flex-wrap gap-4">
                  {(["cut", "maintain", "bulk"] as GoalType[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => setForm((f) => ({ ...f, goalType: g }))}
                      className={`flex-1 min-w-[120px] py-3 rounded-xl text-sm font-bold transition-all capitalize border-2 ${
                        form.goalType === g
                          ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-[1.02]"
                          : "glass-card border-transparent text-text-secondary hover:text-text hover:border-white/10"
                      }`}
                    >
                      {g === "cut" ? "🔥 Cut Weight" : g === "bulk" ? "💪 Build Muscle" : "⚖️ Maintain"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Save */}
          <div className="pt-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full btn-orange py-4 rounded-2xl text-base font-bold flex items-center justify-center gap-3 disabled:opacity-50 transition-all hover:scale-[1.01] active:scale-[0.99]"
            >
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : saved ? <CheckCircle2 className="w-5 h-5" /> : <Save className="w-5 h-5" />}
              {saving ? "Saving Changes…" : saved ? "Profile Updated!" : "Save Profile Settings"}
            </button>
          </div>
        </div>

        {/* Live Stats Panel */}
        <div className="space-y-4">
          <div className="glass-card-orange rounded-2xl p-5">
            <h3 className="font-bold text-text mb-4 text-sm">📊 Live Calculations</h3>
            <div className="space-y-4">
              {[
                { label: "BMR", value: bmr ? `${bmr.toLocaleString()} kcal` : "—", desc: "Calories burned at rest" },
                { label: "TDEE", value: tdee ? `${tdee.toLocaleString()} kcal` : "—", desc: "Total daily energy need" },
                { label: "Calorie Target", value: targetCals ? `${targetCals.toLocaleString()} kcal` : "—", desc: `For ${form.goalType ?? "your"} goal` },
                { label: "BMI", value: bmi ? bmi.toFixed(1) : "—", desc: bmi ? getBMICategory(bmi) : "Body mass index" },
              ].map(({ label, value, desc }) => (
                <div key={label} className="border-b border-[#2a1800] pb-3 last:border-0 last:pb-0">
                  <p className="text-xs text-text-secondary">{label}</p>
                  <p className="text-xl font-bold text-primary">{value}</p>
                  <p className="text-xs text-text-secondary">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 text-xs text-text-secondary">
            <p className="font-semibold text-text mb-1">ℹ️ How we calculate</p>
            <p>We use the <strong className="text-text">Mifflin-St Jeor</strong> equation — the gold standard used by nutritionists worldwide for accurate BMR estimation.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

