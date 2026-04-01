"use client";

import React from "react";

export default function SettingsPage() {
  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark font-display">
      {/* Top Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-[#392f28]">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#221710] rounded-full transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-primary rounded-full"></span>
          </button>
          <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#221710] rounded-full transition-colors">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
      </header>
      
      <div className="w-full px-6 md:px-12 py-16 space-y-20">
        {/* Profile Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">person</span>
              Profile Information
            </h3>
            <button className="text-sm font-bold text-primary hover:underline">Edit profile</button>
          </div>
          
          <div className="bg-white dark:bg-[#221710] p-6 rounded-xl border border-slate-200 dark:border-[#392f28] shadow-sm">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="relative group">
                <div className="size-24 rounded-full bg-cover bg-center ring-4 ring-slate-100 dark:ring-[#392f28]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC0naokbhaiLTeLiZv7F_Qt2RZl7VcqJyzd7XJyKd0rKpsrFopy8Md_HmAPRzqBheZN9oXgkHD4hmHBVwSpzuy1LxTZqLhXYDkEU6ESb_piISm4kW2h-k3ox7ISLQLJci_4iuxpHdjexjldFxSY_ZpUTZMKLIDINL4CCTLvgYzSlmVSd1D8nWkEfPQ4JbxDtPxxUOG04Ck-ZFOfKh3_Jy_pStZ4UTNTrWxbWkzldyeV5bYFkkoZ4c5qprKS4pdp3KQwZV9VnDia5cs')" }}></div>
                <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full border-2 border-white dark:border-[#221710]">
                  <span className="material-symbols-outlined text-sm">photo_camera</span>
                </button>
              </div>
              
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <p className="text-slate-900 dark:text-slate-100 font-semibold">Alex Johnson</p>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <p className="text-slate-900 dark:text-slate-100 font-semibold">alex.johnson@example.com</p>
                </div>
                <div className="space-y-1 col-span-1 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Units Preference</label>
                  <div className="flex gap-2 mt-1">
                    <button className="px-4 py-1.5 rounded-lg bg-primary text-white text-sm font-bold shadow-sm shadow-primary/20">Metric (kg, cm)</button>
                    <button className="px-4 py-1.5 rounded-lg bg-slate-100 dark:bg-[#392f28] text-slate-600 dark:text-slate-400 text-sm font-bold hover:bg-slate-200 dark:hover:bg-[#392f28]/60 transition-colors">Imperial (lb, in)</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Subscription Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">card_membership</span>
            Subscription Management
          </h3>
          <div className="bg-white dark:bg-[#221710] p-6 rounded-xl border border-slate-200 dark:border-[#392f28] relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 p-4">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20 uppercase tracking-widest">Active</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2">
                <p className="text-sm font-bold text-slate-500">Current Plan</p>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white italic">PRO ANNUAL</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Next billing date: <span className="text-slate-700 dark:text-slate-200 font-semibold">October 12, 2026</span></p>
              </div>
              <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
                <button className="flex-1 md:flex-none px-6 py-2.5 bg-slate-100 dark:bg-[#392f28] hover:bg-slate-200 dark:hover:bg-[#392f28]/60 text-slate-900 dark:text-white font-bold rounded-lg transition-colors border border-slate-200 dark:border-transparent">Manage Billing</button>
                <button className="flex-1 md:flex-none px-6 py-2.5 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors shadow-sm shadow-primary/20">Upgrade Plan</button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Notifications & Security Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Notifications */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">notifications_active</span>
              Notifications
            </h3>
            <div className="bg-white dark:bg-[#221710] p-6 rounded-xl border border-slate-200 dark:border-[#392f28] space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">Push Notifications</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Daily reminders and workout alerts</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox"/>
                  <div className="w-11 h-6 bg-slate-200 dark:bg-[#392f28] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">Email Updates</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Weekly progress reports</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox"/>
                  <div className="w-11 h-6 bg-slate-200 dark:bg-[#392f28] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">Marketing &amp; Tips</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Occasional offers and health advice</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input className="sr-only peer" type="checkbox"/>
                  <div className="w-11 h-6 bg-slate-200 dark:bg-[#392f28] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </section>
          
          {/* Account Security */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">security</span>
              Account Security
            </h3>
            <div className="bg-white dark:bg-[#221710] p-6 rounded-xl border border-slate-200 dark:border-[#392f28] space-y-4 shadow-sm">
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-[#392f28]/40 transition-colors group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">lock_reset</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">Change Password</span>
                </div>
                <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
              </button>
              
              <div className="w-full flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">verified_user</span>
                  <div className="text-left">
                    <p className="font-medium text-slate-900 dark:text-slate-200">Two-Factor Auth</p>
                    <p className="text-[10px] text-primary uppercase font-bold tracking-wider mt-0.5">Enabled</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">Setup</button>
              </div>
              
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-red-50 dark:hover:bg-[#392f28]/40 transition-colors group border border-transparent hover:border-red-100 dark:hover:border-transparent">
                <div className="flex items-center gap-3 text-red-500 dark:text-red-400">
                  <span className="material-symbols-outlined">delete_forever</span>
                  <span className="font-medium">Deactivate Account</span>
                </div>
                <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 group-hover:text-red-500">chevron_right</span>
              </button>
            </div>
          </section>
        </div>
        
        {/* Footer Info */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-slate-200 dark:border-[#392f28]">
          <div className="text-slate-500 text-sm">
            FitTrack Pro version 4.2.0-stable
          </div>
          <div className="flex gap-6">
            <a className="text-slate-500 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors" href="#">Privacy Policy</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  );
}
