"use client";

import Link from "next/link";
import React from "react";

export default function OnboardingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      {/* Navigation */}
      <header className="flex items-center justify-between border-b border-primary/20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 md:px-10 py-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-2xl">monitoring</span>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight">FitTrack <span className="text-primary">Pro</span></h2>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 dark:bg-primary/10 hover:bg-primary/20 transition-colors">
            <span className="material-symbols-outlined text-slate-700 dark:text-primary">close</span>
          </Link>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col items-center py-8 px-4 md:px-0 relative z-10">
        <div className="max-w-[800px] w-full flex flex-col gap-8">
          {/* Progress Tracker */}
          <div className="flex flex-col gap-3 px-4">
            <div className="flex gap-6 justify-between items-end">
              <div>
                <p className="text-slate-500 dark:text-primary/60 text-xs font-bold uppercase tracking-widest">Step 02 of 04</p>
                <p className="text-xl font-semibold">Personal Metrics</p>
              </div>
              <p className="text-primary text-sm font-bold">40% Complete</p>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-primary/10 overflow-hidden">
              <div className="h-full rounded-full bg-primary shadow-[0_0_10px_rgba(242,108,13,0.3)] transition-all" style={{ width: "40%" }}></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-7 flex flex-col gap-6 p-4">
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Body Composition</h1>
                <p className="text-slate-500 dark:text-slate-400">Enter your details for accurate BMR and TDEE calculations.</p>
              </div>
              
              <div className="flex flex-col gap-6">
                {/* Gender Toggle */}
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Gender</label>
                  <div className="flex h-12 w-full items-center justify-center rounded-xl bg-slate-100 dark:bg-primary/5 p-1 border border-slate-200 dark:border-primary/10">
                    <label className="flex cursor-pointer h-full grow items-center justify-center rounded-lg px-2 transition-all has-[:checked]:bg-white dark:has-[:checked]:bg-primary has-[:checked]:text-slate-900 dark:has-[:checked]:text-white text-slate-500 dark:text-slate-400 font-bold shadow-sm has-[:checked]:shadow-md">
                      <span className="truncate">Male</span>
                      <input defaultChecked className="hidden" name="gender" type="radio"/>
                    </label>
                    <label className="flex cursor-pointer h-full grow items-center justify-center rounded-lg px-2 transition-all has-[:checked]:bg-white dark:has-[:checked]:bg-primary has-[:checked]:text-slate-900 dark:has-[:checked]:text-white text-slate-500 dark:text-slate-400 font-bold shadow-sm has-[:checked]:shadow-md">
                      <span className="truncate">Female</span>
                      <input className="hidden" name="gender" type="radio"/>
                    </label>
                  </div>
                </div>
                
                {/* Numeric Inputs */}
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Age</span>
                    <input className="w-full rounded-xl border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 p-4 text-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white" placeholder="25" type="number"/>
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Height (cm)</span>
                    <input className="w-full rounded-xl border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 p-4 text-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white" placeholder="180" type="number"/>
                  </label>
                </div>
                
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Current Weight (kg)</span>
                  <input className="w-full rounded-xl border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 p-4 text-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white" placeholder="75.5" type="number"/>
                </label>
                
                {/* Activity Level */}
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Activity Level</label>
                  <select defaultValue="Moderately Active (3-5 days/week)" className="w-full rounded-xl border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 p-4 text-base focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-slate-900 dark:text-white cursor-pointer">
                    <option>Sedentary (Little to no exercise)</option>
                    <option>Lightly Active (1-3 days/week)</option>
                    <option>Moderately Active (3-5 days/week)</option>
                    <option>Very Active (6-7 days/week)</option>
                    <option>Extra Active (Physical job + training)</option>
                  </select>
                </div>
                
                {/* Goal Selection */}
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Primary Goal</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 hover:border-primary transition-all group">
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary mb-1">trending_down</span>
                      <span className="text-xs font-bold uppercase">Cut</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(242,108,13,0.15)]">
                      <span className="material-symbols-outlined mb-1">balance</span>
                      <span className="text-xs font-bold uppercase">Maintain</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 hover:border-primary transition-all group">
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary mb-1">trending_up</span>
                      <span className="text-xs font-bold uppercase">Bulk</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Live Results Sidebar */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 flex flex-col gap-6 p-6 rounded-2xl bg-slate-100 dark:bg-primary/5 border border-slate-200 dark:border-primary/10">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">analytics</span>
                  Real-time Estimates
                </h3>

                <div className="flex flex-col gap-4">
                  {/* BMR Card */}
                  <div className="bg-white dark:bg-background-dark p-4 rounded-xl shadow-sm border border-slate-100 dark:border-primary/5 transition-all hover:border-primary/30">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Basal Metabolic Rate</p>
                      <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-sm">info</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-primary">1,745</span>
                      <span className="text-slate-500 text-sm font-medium">kcal/day</span>
                    </div>
                  </div>

                  {/* TDEE Card */}
                  <div className="bg-white dark:bg-background-dark p-4 rounded-xl shadow-sm border border-slate-100 dark:border-primary/5 transition-all hover:border-primary/30">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Daily Expenditure</p>
                      <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-sm">info</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-primary">2,350</span>
                      <span className="text-slate-500 text-sm font-medium">kcal/day</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-[0.15em] text-center">Recommended Macro Split</p>
                    <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full">
                      <div className="h-full bg-primary" style={{ width: "40%" }} title="Protein"></div>
                      <div className="h-full bg-primary/60" style={{ width: "35%" }} title="Carbs"></div>
                      <div className="h-full bg-primary/30" style={{ width: "25%" }} title="Fats"></div>
                    </div>
                    <div className="mt-3 flex justify-between text-[10px] font-bold text-slate-500">
                      <div className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary"></span> 40% PRO</div>
                      <div className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary/60"></span> 35% CHO</div>
                      <div className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary/30"></span> 25% FAT</div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-primary/10 border border-primary/20">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                    &quot;Based on your maintenance goal, aim for 2,350 kcal per day to keep your current weight with your activity level.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer Navigation */}
          <div className="flex items-center justify-between p-4 mt-4 border-t border-slate-200 dark:border-primary/10">
            <Link href="/" className="flex items-center gap-2 text-slate-500 font-bold hover:text-primary transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
              Back
            </Link>
            <Link href="/dashboard" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all transform hover:scale-[1.02] flex items-center gap-2">
              Next Step
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </main>
      
      {/* Background Decoration */}
      <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
    </div>
  );
}
