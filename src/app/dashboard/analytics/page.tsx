"use client";

import React from "react";

export default function AnalyticsPage() {
  return (
    <div className="flex-1 w-full p-8 lg:p-12 space-y-16 lg:space-y-20 font-display">
      {/* Header & Date Picker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Analytics Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Detailed performance insights for the last 30 days</p>
        </div>
        <div className="flex bg-slate-200 dark:bg-white/5 p-1 rounded-xl border border-transparent dark:border-white/10">
          <button className="px-4 py-2 text-sm font-medium rounded-lg text-slate-900 dark:text-slate-100">7D</button>
          <button className="px-4 py-2 text-sm font-medium bg-primary text-white shadow-lg shadow-primary/20 rounded-lg">30D</button>
          <button className="px-4 py-2 text-sm font-medium rounded-lg text-slate-900 dark:text-slate-100">90D</button>
          <button className="px-4 py-2 text-sm font-medium rounded-lg text-slate-900 dark:text-slate-100">1Y</button>
        </div>
      </div>
      
      {/* Metric Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-2xl p-6 hover:border-primary/40 transition-all group shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-600 dark:text-slate-400 font-medium">Basal Metabolic Rate (BMR)</p>
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">bolt</span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">1,850</h3>
            <span className="text-sm font-semibold text-slate-500">kcal/day</span>
          </div>
          <p className="text-red-500 text-sm font-medium mt-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">trending_down</span> -0.5% from last month
          </p>
        </div>
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-2xl p-6 hover:border-primary/40 transition-all group shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-600 dark:text-slate-400 font-medium">Total Daily Energy Expenditure</p>
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">exercise</span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">2,400</h3>
            <span className="text-sm font-semibold text-slate-500">kcal/day</span>
          </div>
          <p className="text-emerald-500 text-sm font-medium mt-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">trending_up</span> +1.2% activity increase
          </p>
        </div>
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-2xl p-6 hover:border-primary/40 transition-all group shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-600 dark:text-slate-400 font-medium">Body Mass Index (BMI)</p>
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">monitor_weight</span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">22.4</h3>
            <span className="text-sm font-semibold px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-500">Normal</span>
          </div>
          <p className="text-emerald-500 text-sm font-medium mt-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">trending_down</span> -0.2% improvement
          </p>
        </div>
      </div>
      
      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Line Chart: Weight Trend */}
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-2xl p-6 flex flex-col h-[400px] shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Weight Trend</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">30-day progression</p>
            </div>
            <button className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
              Full Report <span className="material-symbols-outlined text-sm">open_in_new</span>
            </button>
          </div>
          <div className="flex-1 relative flex items-end gap-1">
            <div className="absolute inset-0 flex items-end pointer-events-none opacity-50">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path className="text-primary" d="M0,80 Q10,75 20,78 T40,65 T60,60 T80,55 T100,50" fill="none" stroke="currentColor" strokeWidth="3"></path>
                <path d="M0,80 Q10,75 20,78 T40,65 T60,60 T80,55 T100,50 L100,100 L0,100 Z" fill="url(#grad)" opacity="0.15"></path>
                <defs>
                  <linearGradient id="grad" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: "var(--primary)", stopOpacity: 1 }}></stop>
                    <stop offset="100%" style={{ stopColor: "var(--primary)", stopOpacity: 0 }}></stop>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="absolute left-0 h-full flex flex-col justify-between text-[10px] text-slate-400 -translate-x-2">
              <span>80kg</span>
              <span>78kg</span>
              <span>76kg</span>
              <span>74kg</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between text-[10px] text-slate-500 uppercase tracking-widest px-2 font-bold">
            <span>Oct 01</span>
            <span>Oct 10</span>
            <span>Oct 20</span>
            <span>Oct 30</span>
          </div>
        </div>
        
        {/* Bar Chart: Calorie Adherence */}
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-2xl p-6 flex flex-col h-[400px] shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Daily Calorie Balance</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">Target vs Actual Intake</p>
            </div>
            <div className="flex gap-4 text-xs font-medium text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary"></span> Actual</div>
              <div className="flex items-center gap-1"><span className="size-2 rounded-full bg-slate-300 dark:bg-white/20"></span> Target</div>
            </div>
          </div>
          <div className="flex-1 flex items-end justify-between gap-3 px-2">
            {[
              { day: "MON", fill: "70%", target: "80%" },
              { day: "TUE", fill: "85%", target: "80%" },
              { day: "WED", fill: "60%", target: "80%" },
              { day: "THU", fill: "95%", target: "80%" },
              { day: "FRI", fill: "80%", target: "80%" },
              { day: "SAT", fill: "110%", target: "80%", isOver: true },
              { day: "SUN", fill: "75%", target: "80%" },
            ].map(({ day, fill, target, isOver }) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-slate-100 dark:bg-white/5 rounded-t-lg h-[80%] relative overflow-hidden">
                  <div className={`absolute bottom-0 w-full ${isOver ? 'bg-red-500/80' : 'bg-primary'} rounded-t-lg transition-all`} style={{ height: fill }}></div>
                </div>
                <span className="text-[10px] text-slate-500 font-bold">{day}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">info</span>
            <p className="text-xs text-slate-600 dark:text-slate-400">You stayed within 5% of your target for 6/7 days this week. Excellent adherence!</p>
          </div>
        </div>
      </div>
      
      {/* Weekly Averages Table */}
      <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-200 dark:border-primary/10">
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">Weekly Averages</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-primary/5 text-xs uppercase tracking-widest text-slate-600 dark:text-slate-400">
                <th className="px-6 py-4 font-bold">Week Range</th>
                <th className="px-6 py-4 font-bold text-right">Avg Weight</th>
                <th className="px-6 py-4 font-bold text-right">Avg Intake</th>
                <th className="px-6 py-4 font-bold text-right">Protein</th>
                <th className="px-6 py-4 font-bold text-right">Active Mins</th>
                <th className="px-6 py-4 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-primary/10">
              <tr className="hover:bg-slate-50 dark:hover:bg-primary/5 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">Oct 23 - Oct 29</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">75.4 kg</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">2,240 kcal</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">165g</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">45m</td>
                <td className="px-6 py-4 text-sm text-right">
                  <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase">SURPLUS</span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-primary/5 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">Oct 16 - Oct 22</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">75.8 kg</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">2,100 kcal</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">158g</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">52m</td>
                <td className="px-6 py-4 text-sm text-right">
                  <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-bold uppercase">MAINTAIN</span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-primary/5 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">Oct 09 - Oct 15</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">76.2 kg</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">1,950 kcal</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">160g</td>
                <td className="px-6 py-4 text-sm text-right text-slate-700 dark:text-slate-300">38m</td>
                <td className="px-6 py-4 text-sm text-right">
                  <span className="px-2 py-1 rounded-md bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase">DEFICIT</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-primary/5 flex justify-center border-t border-slate-200 dark:border-primary/10">
          <button className="text-sm font-bold text-slate-500 hover:text-primary transition-colors">View All Historical Data</button>
        </div>
      </div>
{/* 
      <footer className="mt-12 py-8 text-center border-t border-slate-200 dark:border-primary/10">
        <p className="text-sm text-slate-500 dark:text-slate-500">© 2026 FitTrack Pro. All metabolic estimates based on Mifflin-St Jeor equation.</p>
      </footer> */}
    </div>
  );
}
