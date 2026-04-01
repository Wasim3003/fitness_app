"use client";

import React from "react";

export default function CalendarTrackerPage() {
  return (
    <div className="flex-1 flex flex-col lg:flex-row gap-24 px-8 py-20 lg:px-16 font-display">
      {/* Left Section: Calendar & Stats */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Consistency Tracker</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Visualize your journey and maintain your momentum.</p>
          </div>
          <div className="flex gap-2">
            <div className="flex flex-col items-end">
              <span className="text-xs uppercase tracking-wider font-bold text-primary">Current Streak</span>
              <span className="text-2xl font-bold text-slate-900 dark:text-white">12 Days 🔥</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-6 flex flex-col gap-1">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Logged Days</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">248</span>
            <span className="text-primary text-xs font-bold">+5 this week</span>
          </div>
          <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-6 flex flex-col gap-1">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Avg. Calories</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">2,140</span>
            <span className="text-emerald-500 text-xs font-bold">On target</span>
          </div>
          <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-6 flex flex-col gap-1">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Water Goal</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">85%</span>
            <span className="text-primary text-xs font-bold">Goal: 3L/day</span>
          </div>
        </div>

        {/* Calendar Card */}
        <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white rounded-lg transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <h3 className="text-lg font-bold uppercase tracking-widest text-slate-900 dark:text-white">October 2026</h3>
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white rounded-lg transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {/* Weekdays */}
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map(day => (
               <div key={day} className="text-center text-xs font-bold text-slate-400 py-2">{day}</div>
            ))}
            
            {/* Calendar Days (Mockup) */}
            {/* Row 1 */}
            {[27, 28, 29, 30].map(day => (
              <div key={`prev-${day}`} className="h-14 sm:h-20 border border-slate-100 dark:border-slate-800 rounded-lg flex items-start p-2 relative group opacity-30 text-slate-900 dark:text-white">
                <span className="text-xs font-medium">{day}</span>
              </div>
            ))}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(day => (
              <div key={day} className="h-14 sm:h-20 border border-slate-100 dark:border-slate-800 rounded-lg bg-primary/20 flex items-start p-2 relative group text-slate-900 dark:text-white">
                <span className="text-xs font-bold">{day}</span>
                <div className="absolute inset-x-2 bottom-2 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(242,108,13,0.5)]"></div>
              </div>
            ))}
            <div className="h-14 sm:h-20 ring-2 ring-primary bg-primary border-transparent rounded-lg flex items-start p-2 relative group shadow-lg shadow-primary/30">
              <span className="text-xs font-bold text-white">12</span>
              <span className="absolute bottom-2 right-2 text-white material-symbols-outlined text-sm">bolt</span>
            </div>
            {[13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(day => (
              <div key={day} className="h-14 sm:h-20 border border-slate-100 dark:border-slate-800 rounded-lg flex items-start p-2 relative group text-slate-900 dark:text-white">
                <span className="text-xs font-medium">{day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Section: Side Panel Logging */}
      <div className="w-full lg:w-96 flex flex-col gap-6">
        <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4 text-slate-900 dark:text-white">
            <span className="material-symbols-outlined text-primary">edit_note</span>
            <h2 className="text-xl font-bold">Log Today&apos;s Data</h2>
          </div>
          
          {/* Form Sections */}
          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <span className="material-symbols-outlined text-sm">restaurant</span>
                Calories Consumed
              </label>
              <div className="relative">
                <input className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-lg focus:ring-2 focus:ring-primary py-3 px-4 outline-none" placeholder="e.g. 2100" type="number"/>
                <span className="absolute right-4 top-3.5 text-slate-400 text-sm">kcal</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <span className="material-symbols-outlined text-sm">water_drop</span>
                Water Intake
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3].map(i => (
                  <button key={i} className="aspect-square flex items-center justify-center rounded-lg bg-primary/20 text-primary border border-primary/30">
                    <span className="material-symbols-outlined text-sm">check</span>
                  </button>
                ))}
                <button className="aspect-square flex items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-slate-400">0.5L</span>
                </button>
                <button className="aspect-square flex items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-slate-400">0.5L</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-500 mt-2">1.5L / 3.0L Target</p>
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <span className="material-symbols-outlined text-sm">fitness_center</span>
                Workout Notes
              </label>
              <textarea className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-lg focus:ring-2 focus:ring-primary py-3 px-4 resize-none outline-none" placeholder="How was your training session today?" rows={4}></textarea>
            </div>
          </div>
          
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/30 mt-4">
            <span className="material-symbols-outlined">save</span>
            Log Today
          </button>
        </div>

        {/* Side Tip */}
        <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary">lightbulb</span>
            <div>
              <h4 className="text-sm font-bold text-primary mb-1">Consistency Tip</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">Logging your water intake immediately after each glass increases the likelihood of reaching your daily goal by 40%.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
