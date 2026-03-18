"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Zap, ArrowRight, ArrowLeft, X, User, Activity, Target, CheckCircle2, Loader2 } from "lucide-react";
import { calculateBMR, calculateTDEE, calculateGoalCalories, ACTIVITY_LABELS, ActivityLevel, GoalType } from "@/lib/fitness";

const STEPS = ["Account", "Body Metrics", "Your Goal", "Review"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    age: 25,
    gender: "male" as "male" | "female",
    height: 175,
    weight: 75,
    activityLevel: "moderate" as ActivityLevel,
    goalType: "maintain" as GoalType,
  });

  // Live estimates
  const bmr = calculateBMR(formData.gender, formData.weight, formData.height, formData.age);
  const tdee = calculateTDEE(bmr, formData.activityLevel);
  const goalCals = calculateGoalCalories(tdee, formData.goalType);

  function update<K extends keyof typeof formData>(key: K, value: typeof formData[K]) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  async function handleFinish() {
    setLoading(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, onboarded: true }),
      });
      if (res.ok) {
        router.push("/dashboard");
      }
    } finally {
      setLoading(false);
    }
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 md:px-12 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold">FitTrack <span className="text-primary">Pro</span></span>
        </div>
        <button onClick={() => router.push("/")} className="text-muted hover:text-text transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-3xl">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-xs text-text-secondary font-medium">STEP {String(step + 1).padStart(2, "0")} OF {String(STEPS.length).padStart(2, "0")}</div>
                <div className="text-xl font-bold text-text">{STEPS[step]}</div>
              </div>
              <div className="text-sm text-primary font-semibold">{Math.round(progress)}% Complete</div>
            </div>
            <div className="progress-bar">
              <div className="progress-fill transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Left: Form */}
            <div className="flex-[3] animate-slide-up">
              {step === 0 && (
                <StepAccount formData={formData} update={update} />
              )}
              {step === 1 && (
                <StepBodyMetrics formData={formData} update={update} />
              )}
              {step === 2 && (
                <StepGoal formData={formData} update={update} />
              )}
              {step === 3 && (
                <StepReview formData={formData} bmr={bmr} tdee={tdee} goalCals={goalCals} />
              )}
            </div>

            {/* Right: Real-time estimates */}
            <div className="flex-[2]">
              <div className="glass-card rounded-2xl p-6 sticky top-6">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-text">Real-time Estimates</span>
                </div>

                <div className="space-y-4">
                  <div className="glass-card-orange rounded-xl p-4">
                    <div className="text-xs text-text-secondary font-medium mb-1 uppercase tracking-wide">Basal Metabolic Rate</div>
                    <div className="text-3xl font-black text-primary">{bmr.toLocaleString()}</div>
                    <div className="text-xs text-text-secondary">kcal/day</div>
                  </div>

                  <div className="glass-card-orange rounded-xl p-4">
                    <div className="text-xs text-text-secondary font-medium mb-1 uppercase tracking-wide">Daily Expenditure</div>
                    <div className="text-3xl font-black text-primary">{tdee.toLocaleString()}</div>
                    <div className="text-xs text-text-secondary">kcal/day</div>
                  </div>

                  <div className="glass-card rounded-xl p-4">
                    <div className="text-xs text-text-secondary font-medium mb-3 uppercase tracking-wide">Recommended Macro Split</div>
                    <div className="flex gap-1 mb-2">
                      <div className="h-2 rounded-full bg-orange-500" style={{ width: "40%" }} />
                      <div className="h-2 rounded-full bg-orange-300" style={{ width: "35%" }} />
                      <div className="h-2 rounded-full bg-orange-700" style={{ width: "25%" }} />
                    </div>
                    <div className="flex text-xs text-text-secondary gap-4">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500 inline-block"/>40% PRO</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-300 inline-block"/>35% CHO</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-700 inline-block"/>25% FAT</span>
                    </div>
                  </div>

                  <div className="glass-card rounded-xl p-4 text-xs text-text-secondary leading-relaxed italic">
                    &ldquo;Based on your {formData.goalType} goal, aim for {goalCals.recommended.toLocaleString()} kcal per day with your activity level.&rdquo;
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-border text-text-secondary hover:text-primary hover:border-primary transition-all disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                className="btn-orange flex items-center gap-2 px-8 py-3 text-sm font-semibold rounded-full"
              >
                Next Step
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={loading}
                className="btn-orange flex items-center gap-2 px-8 py-3 text-sm font-semibold rounded-full disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><CheckCircle2 className="w-4 h-4" /> Launch Dashboard</>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Step Components ───────────────────────────────────────────────────────────

function StepAccount({ formData, update }: { formData: any; update: any }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text mb-1">Personal Info</h2>
        <p className="text-text-secondary text-sm">Tell us a bit about yourself to personalize your experience.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-3">Gender</label>
        <div className="flex flex-col sm:flex-row gap-3">
          {(["male", "female"] as const).map((g) => (
            <button
              key={g}
              onClick={() => update("gender", g)}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm capitalize transition-all ${
                formData.gender === g
                  ? "bg-primary text-white shadow-orange-md"
                  : "glass-card text-text-secondary hover:text-primary hover:border-primary/30"
              }`}
            >
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepBodyMetrics({ formData, update }: { formData: any; update: any }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text mb-1">Body Composition</h2>
        <p className="text-text-secondary text-sm">Enter your details for accurate BMR and TDEE calculations.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-text-secondary mb-2">Age</label>
          <input type="number" className="input-dark" placeholder="25" value={formData.age}
            onChange={(e) => update("age", parseInt(e.target.value) || 25)} min={15} max={90} />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-text-secondary mb-2">Height (cm)</label>
          <input type="number" className="input-dark" placeholder="175" value={formData.height}
            onChange={(e) => update("height", parseFloat(e.target.value) || 175)} min={100} max={250} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Current Weight (kg)</label>
        <input type="number" className="input-dark" placeholder="75.5" value={formData.weight}
          onChange={(e) => update("weight", parseFloat(e.target.value) || 75)} min={30} max={300} step={0.5} />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Activity Level</label>
        <select
          className="input-dark appearance-none"
          value={formData.activityLevel}
          onChange={(e) => update("activityLevel", e.target.value as ActivityLevel)}
        >
          {Object.entries(ACTIVITY_LABELS).map(([key, label]) => (
            <option key={key} value={key} style={{ background: "#1a1000" }}>{label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function StepGoal({ formData, update }: { formData: any; update: any }) {
  const goals = [
    { key: "cut", icon: "📉", label: "CUT", desc: "Lose body fat, preserve muscle" },
    { key: "maintain", icon: "⚖️", label: "MAINTAIN", desc: "Keep current weight, improve composition" },
    { key: "bulk", icon: "📈", label: "BULK", desc: "Build muscle mass, gain strength" },
  ] as const;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text mb-1">Your Primary Goal</h2>
        <p className="text-text-secondary text-sm">Choose your main fitness objective for personalized recommendations.</p>
      </div>

      <div className="space-y-3">
        {goals.map((g) => (
          <button
            key={g.key}
            onClick={() => update("goalType", g.key)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
              formData.goalType === g.key
                ? "border-primary bg-primary/10 shadow-orange-sm"
                : "glass-card hover:border-border-bright"
            }`}
          >
            <span className="text-2xl">{g.icon}</span>
            <div>
              <div className={`font-bold text-sm ${formData.goalType === g.key ? "text-primary" : "text-text"}`}>{g.label}</div>
              <div className="text-xs text-text-secondary">{g.desc}</div>
            </div>
            {formData.goalType === g.key && (
              <CheckCircle2 className="w-5 h-5 text-primary ml-auto" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepReview({ formData, bmr, tdee, goalCals }: { formData: any; bmr: number; tdee: number; goalCals: any }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text mb-1">Your Fitness Profile</h2>
        <p className="text-text-secondary text-sm">Review your personalized plan before launching your dashboard.</p>
      </div>

      <div className="space-y-3">
        {[
          { label: "Gender", value: formData.gender },
          { label: "Age", value: `${formData.age} years` },
          { label: "Height", value: `${formData.height} cm` },
          { label: "Weight", value: `${formData.weight} kg` },
          { label: "Activity Level", value: formData.activityLevel },
          { label: "Goal", value: formData.goalType.toUpperCase() },
          { label: "BMR", value: `${bmr.toLocaleString()} kcal/day` },
          { label: "TDEE", value: `${tdee.toLocaleString()} kcal/day` },
          { label: "Target Calories", value: `${goalCals.recommended.toLocaleString()} kcal/day` },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2 border-b border-border/50">
            <span className="text-sm text-text-secondary">{row.label}</span>
            <span className="text-sm font-semibold text-text capitalize">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
