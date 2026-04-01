"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="p-12 pt-20 pb-48 w-full font-display flex flex-col gap-20 lg:gap-24">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 mt-10 md:mt-0">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome back, Alex!</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">You&apos;ve hit 85% of your target this week. Keep going!</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">add_circle</span>
            Log Meal
          </button>
          <button className="flex items-center gap-2 bg-slate-200 dark:bg-white/5 text-slate-900 dark:text-white px-5 py-2.5 rounded-xl font-bold hover:bg-slate-300 dark:hover:bg-white/10 transition-all border border-slate-300 dark:border-white/10">
            <span className="material-symbols-outlined text-primary">water_drop</span>
            Log Water
          </button>
        </div>
      </header>
      
      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {/* Calorie Card */}
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Daily Calories</span>
            <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">local_fire_department</span>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">1,840</span>
            <span className="text-slate-400 dark:text-slate-500 font-medium mb-1">/ 2,300 kcal</span>
          </div>
          <div className="w-full bg-slate-100 dark:border-white/5 dark:bg-white/5 h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: "80%" }}></div>
          </div>
          <p className="text-sm mt-3 text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">info</span>
            460 kcal remaining for today
          </p>
        </div>
        
        {/* Water Card */}
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Water Intake</span>
            <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">opacity</span>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">1.2</span>
            <span className="text-slate-400 dark:text-slate-500 font-medium mb-1">/ 2.5 Liters</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-white/5 h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: "48%" }}></div>
          </div>
          <p className="text-sm mt-3 text-primary font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">trending_up</span>
            +0.5L since last hour
          </p>
        </div>
        
        {/* Streak Card */}
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-xl p-6 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Current Streak</span>
            <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg filled-icon">workspace_premium</span>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">14 Days</span>
          </div>
          <div className="flex gap-1 mt-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-1.5 flex-1 bg-primary rounded-full drop-shadow-[0_0_4px_rgba(242,108,13,0.5)]"></div>
            ))}
            {[6, 7].map((i) => (
              <div key={i} className="h-1.5 flex-1 bg-slate-200 dark:bg-white/10 rounded-full"></div>
            ))}
          </div>
          <p className="text-sm mt-3 text-slate-500 dark:text-slate-400">Personal best is 21 days</p>
        </div>
      </div>
      
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Calorie Trend Chart */}
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Calories vs Target</h3>
            <select className="bg-transparent border-none text-sm text-primary font-bold focus:ring-0 cursor-pointer outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-4 px-2">
            {[
              { day: "Mon", fill: "75%" },
              { day: "Tue", fill: "85%" },
              { day: "Wed", fill: "95%" },
              { day: "Thu", fill: "60%" },
              { day: "Fri", fill: "80%" },
              { day: "Sat", fill: "40%" },
              { day: "Sun", fill: "82%" },
            ].map(({ day, fill }) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-3 h-full">
                <div className="w-full relative group flex flex-col items-center justify-end h-full">
                  <div className="w-full bg-primary/10 rounded-t-md absolute bottom-0 h-[90%] border-t border-primary/20"></div>
                  <div
                    className="w-2/3 bg-primary rounded-t-md z-10 transition-all group-hover:brightness-110 shadow-lg shadow-primary/20"
                    style={{ height: fill }}
                  ></div>
                </div>
                <span className="text-xs text-slate-400 font-medium">{day}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-8 justify-center">
            <div className="flex items-center gap-2">
              <div className="size-3 bg-primary rounded-full shadow-[0_0_8px_rgba(242,108,13,0.5)]"></div>
              <span className="text-xs text-slate-500">Actual Calories</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 bg-primary/20 rounded-full border border-primary/40"></div>
              <span className="text-xs text-slate-500">Daily Target</span>
            </div>
          </div>
        </div>
        
        {/* Recent Meals */}
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Recent Logged Meals</h3>
            <button className="text-primary text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4 flex-1">
            {[
              { name: "Grilled Chicken Salad", time: "Lunch • 1:45 PM", icon: "lunch_dining", cal: 450, tag: "High Protein" },
              { name: "Oatmeal with Berries", time: "Breakfast • 8:30 AM", icon: "breakfast_dining", cal: 320, tag: "Fiber Rich" },
              { name: "Greek Yogurt", time: "Snack • 11:00 AM", icon: "icecream", cal: 150, tag: "Dairy" }
            ].map((meal, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 hover:bg-primary/5 rounded-xl transition-all cursor-pointer border border-transparent hover:border-primary/20">
                <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">{meal.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">{meal.name}</h4>
                  <p className="text-xs text-slate-500">{meal.time}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-sm text-primary">{meal.cal} kcal</p>
                  <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{meal.tag}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-primary/10">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Today&apos;s Macros</span>
              <div className="flex gap-4">
                <div className="flex items-center gap-1">
                  <span className="size-2 bg-primary rounded-full shadow-[0_0_4px_rgba(242,108,13,0.5)]"></span>
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">P: 120g</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="size-2 bg-slate-400 rounded-full"></span>
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">C: 180g</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="size-2 bg-slate-600 rounded-full"></span>
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">F: 60g</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
