// BMR & TDEE Calculations using Mifflin-St Jeor Equation

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very_active";

export type GoalType = "cut" | "maintain" | "bulk";

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: "Sedentary (little or no exercise)",
  light: "Lightly Active (1-3 days/week)",
  moderate: "Moderately Active (3-5 days/week)",
  active: "Very Active (6-7 days/week)",
  very_active: "Extra Active (physical job + daily training)",
};

/**
 * Mifflin-St Jeor BMR Formula
 * Male:   10 × weight(kg) + 6.25 × height(cm) − 5 × age + 5
 * Female: 10 × weight(kg) + 6.25 × height(cm) − 5 × age − 161
 */
export function calculateBMR(
  gender: string,
  weight: number,
  height: number,
  age: number
): number {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return Math.round(gender?.toLowerCase() === "male" ? base + 5 : base - 161);
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

export function calculateGoalCalories(
  tdee: number,
  goal: GoalType
): { min: number; max: number; recommended: number } {
  switch (goal) {
    case "cut":
      return { min: tdee - 500, max: tdee - 300, recommended: tdee - 400 };
    case "bulk":
      return { min: tdee + 250, max: tdee + 400, recommended: tdee + 300 };
    case "maintain":
    default:
      return { min: tdee - 100, max: tdee + 100, recommended: tdee };
  }
}

export function calculateBMI(weight: number, height: number): number {
  const heightM = height / 100;
  return parseFloat((weight / (heightM * heightM)).toFixed(1));
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export function calculateMacros(
  calories: number,
  goal: GoalType
): { protein: number; carbs: number; fat: number } {
  // Protein: 30-40%, Carbs: 30-45%, Fat: 20-30%
  if (goal === "cut") {
    // High protein for muscle preservation
    const protein = Math.round((calories * 0.4) / 4);
    const fat = Math.round((calories * 0.3) / 9);
    const carbs = Math.round((calories * 0.3) / 4);
    return { protein, carbs, fat };
  } else if (goal === "bulk") {
    const protein = Math.round((calories * 0.3) / 4);
    const fat = Math.round((calories * 0.25) / 9);
    const carbs = Math.round((calories * 0.45) / 4);
    return { protein, carbs, fat };
  } else {
    const protein = Math.round((calories * 0.35) / 4);
    const fat = Math.round((calories * 0.30) / 9);
    const carbs = Math.round((calories * 0.35) / 4);
    return { protein, carbs, fat };
  }
}

export interface DailyLogEntry {
  date: string;
  caloriesConsumed: number;
}

export function calculateStreak(logs: DailyLogEntry[]): number {
  if (!logs.length) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const logDates = new Set(logs.map((l) => l.date));
  let streak = 0;
  const cursor = new Date(today);

  // Allow grace day (yesterday + today both count as active)
  while (true) {
    const dateStr = cursor.toISOString().split("T")[0];
    if (logDates.has(dateStr)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      // Check grace day: skip one day
      cursor.setDate(cursor.getDate() - 1);
      const prevDateStr = cursor.toISOString().split("T")[0];
      if (streak === 0 && logDates.has(prevDateStr)) {
        // Start streak from yesterday (today not yet logged)
        cursor.setDate(cursor.getDate() + 1);
        continue;
      }
      break;
    }
  }

  return streak;
}

export function detectPlateau(
  weightLogs: { date: string; weight: number }[]
): boolean {
  if (weightLogs.length < 10) return false;

  const recent = weightLogs.slice(-14);
  const weights = recent.map((l) => l.weight);
  const maxW = Math.max(...weights);
  const minW = Math.min(...weights);
  // Plateau if change < 0.5 kg over 14 days
  return maxW - minW < 0.5;
}

export function getWeeklyConsistencyScore(logs: DailyLogEntry[]): number {
  const today = new Date();
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const recentLogs = logs.filter((l) => new Date(l.date) >= weekAgo);
  return Math.round((recentLogs.length / 7) * 100);
}

// Workout Recommendations
export type WorkoutType = "strength" | "cardio" | "hiit" | "rest" | "flexibility";

export interface WorkoutRecommendation {
  type: WorkoutType;
  name: string;
  duration: number;
  exercises: string[];
  description: string;
}

const WORKOUT_LIBRARY: Record<string, WorkoutRecommendation> = {
  upper_strength: {
    type: "strength",
    name: "Upper Body Strength",
    duration: 45,
    exercises: ["Bench Press", "Pull-ups", "Shoulder Press", "Dips", "Bicep Curls"],
    description: "Focus on compound pushing and pulling movements",
  },
  lower_strength: {
    type: "strength",
    name: "Lower Body Power",
    duration: 50,
    exercises: ["Squats", "Deadlifts", "Lunges", "Leg Press", "Calf Raises"],
    description: "Build leg strength and power with compound lifts",
  },
  hiit_cardio: {
    type: "hiit",
    name: "HIIT Blast",
    duration: 30,
    exercises: ["Burpees", "Jump Squats", "Mountain Climbers", "Box Jumps", "Sprint Intervals"],
    description: "High-intensity interval training for fat burn",
  },
  steady_cardio: {
    type: "cardio",
    name: "Steady State Cardio",
    duration: 40,
    exercises: ["Treadmill Run", "Cycling", "Rowing Machine"],
    description: "Moderate intensity cardio for endurance",
  },
  full_body: {
    type: "strength",
    name: "Full Body Circuit",
    duration: 45,
    exercises: ["Deadlifts", "Push-ups", "Rows", "Goblet Squats", "Plank"],
    description: "Balanced full-body workout for overall fitness",
  },
  active_recovery: {
    type: "flexibility",
    name: "Active Recovery",
    duration: 30,
    exercises: ["Yoga Flow", "Dynamic Stretching", "Foam Rolling", "Light Walking"],
    description: "Promote recovery and flexibility",
  },
  rest: {
    type: "rest",
    name: "Rest Day",
    duration: 0,
    exercises: [],
    description: "Complete rest for muscle recovery and growth",
  },
};

const WEEKLY_PLANS: Record<GoalType, string[]> = {
  cut: [
    "upper_strength",
    "hiit_cardio",
    "lower_strength",
    "steady_cardio",
    "full_body",
    "hiit_cardio",
    "rest",
  ],
  bulk: [
    "upper_strength",
    "lower_strength",
    "active_recovery",
    "upper_strength",
    "lower_strength",
    "full_body",
    "rest",
  ],
  maintain: [
    "full_body",
    "steady_cardio",
    "upper_strength",
    "active_recovery",
    "lower_strength",
    "hiit_cardio",
    "rest",
  ],
};

export function getWorkoutRecommendation(
  goal: GoalType,
  dayOfWeek: number // 0 = Sunday
): WorkoutRecommendation {
  const plan = WEEKLY_PLANS[goal];
  const adjustedDay = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const workoutKey = plan[adjustedDay];
  return WORKOUT_LIBRARY[workoutKey];
}
