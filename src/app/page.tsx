import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-2xl">monitoring</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              FitTrack <span className="text-primary">Pro</span>
            </h2>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
              Features
            </Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#pricing">
              Pricing
            </Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">
              About
            </Link>
            <Link href="/signup" className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all transform hover:scale-105">
              Get Started
            </Link>
          </nav>
          <button className="md:hidden text-slate-900 dark:text-white">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-48">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
            <div className="lg:col-span-2 flex flex-col gap-10">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full w-fit">
                <span className="text-primary text-xs font-bold uppercase tracking-widest">
                  New: AI Meal Planner
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-slate-900 dark:text-white">
                Master Your <br />
                <span className="text-primary">Fitness Data</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                Track your BMR, TDEE, and daily activity with precision. Unlock personalized insights to hit your body composition goals faster than ever.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup" className="text-center bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-primary/20">
                  Start Your Journey
                </Link>
                <button className="bg-slate-200 dark:bg-white/5 hover:bg-slate-300 dark:hover:bg-white/10 px-8 py-4 rounded-xl text-lg font-bold transition-all border border-slate-300 dark:border-white/10">
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-slate-400"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-slate-500"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-slate-600"></div>
                </div>
                <span>Joined by 10k+ fitness enthusiasts</span>
              </div>
            </div>
            <div className="lg:col-span-3 relative">
              <div className="absolute -inset-10 bg-primary/20 blur-[100px] rounded-full opacity-40"></div>
              <div className="relative bg-slate-200 dark:bg-slate-800 rounded-3xl aspect-[16/10] w-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10 transform hover:scale-[1.02] transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent"></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Fitness Tracking Dashboard"
                  className="w-full h-full object-cover opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnvJd19oNzSP0raU1SnodKwwUnAhJ5jauRagpYfOfbvZo-R7_mZt65MvLLsJTo-WblzjSGlsgAIrWTeOdwRducJFuFt2ULph5EYF53j01zxrBFGNDUpu9FjpN3Nd-P67BG_LfzffcLOy3piidZD9rsUTh-gy0iOT5DhJTHq-bSUkLO8bKktAHJNO9YEA3i3RXo_bbvypzusp0Ah6sSl5fKbN4XQQqH-GVgjjgbT_18KSDhBlpaiHLUlS1j22sgJsX0ifsJEttCqpE"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-32 bg-slate-100 dark:bg-primary/5" id="features">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12">
            <div className="flex flex-col gap-4 mb-20 text-center">
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Capabilities</h2>
              <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">Powerful Analytics at Your Fingertips</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                Everything you need to monitor your health and optimize your performance with professional-grade data science.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="group p-8 rounded-2xl bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 hover:border-primary/40 transition-all shadow-sm">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-3xl">bar_chart</span>
                </div>
                <h4 className="text-xl font-bold mb-3 dark:text-white">Advanced Analytics</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Deep dives into your metabolic data, TDEE fluctuations, and long-term caloric trends.</p>
              </div>
              <div className="group p-8 rounded-2xl bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 hover:border-primary/40 transition-all shadow-sm">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-3xl">calendar_today</span>
                </div>
                <h4 className="text-xl font-bold mb-3 dark:text-white">Smart Calendar</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Schedule workouts and track consistency over time with automated weight logging reminders.</p>
              </div>
              <div className="group p-8 rounded-2xl bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/10 hover:border-primary/40 transition-all shadow-sm">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                </div>
                <h4 className="text-xl font-bold mb-3 dark:text-white">AI Recommendations</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Personalized meal and exercise plans dynamically adjusted based on your actual performance data.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-32" id="pricing">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12">
            <div className="text-center mb-20">
              <h3 className="text-4xl font-bold dark:text-white mb-4">Choose Your Plan</h3>
              <p className="text-slate-600 dark:text-slate-400">Scale your fitness journey with the right tools.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Free Plan */}
              <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-primary/10 bg-white dark:bg-background-dark p-8 transition-all hover:shadow-xl">
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Basic</h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-slate-900 dark:text-white">$0</span>
                    <span className="text-slate-500 font-medium">/month</span>
                  </div>
                  <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm italic">Great for getting started</p>
                </div>
                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span>Basic BMR tracking</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span>Manual weight logging</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span>Community access</span>
                  </div>
                </div>
                <button className="w-full py-4 rounded-xl border border-primary text-primary font-bold hover:bg-primary/10 transition-colors">
                  Get Started
                </button>
              </div>
              {/* Premium Plan */}
              <div className="relative flex flex-col rounded-2xl border-2 border-primary bg-primary/5 p-8 transition-all hover:shadow-2xl shadow-primary/10">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Premium</h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-slate-900 dark:text-white">$9.99</span>
                    <span className="text-slate-500 font-medium">/month</span>
                  </div>
                  <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm italic">For serious fitness optimization</p>
                </div>
                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span>Full TDEE analytics</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span>AI Personal Recommendations</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span>Ad-free experience</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span>Priority support & Coaching</span>
                  </div>
                </div>
                <button className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all transform hover:scale-[1.02]">
                  Go Pro Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12">
            <div className="bg-background-dark border border-primary/20 rounded-[3rem] p-16 lg:p-24 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/10 opacity-50"></div>
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Ready to hit your <br />
                  goals faster?
                </h2>
                <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                  Join thousands of others who have transformed their bodies using data-driven insights.
                </p>
                <Link href="/signup" className="inline-block bg-primary hover:bg-primary/90 text-white px-10 py-5 rounded-xl text-xl font-bold transition-all shadow-xl shadow-primary/30">
                  Start Free Trial Today
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-primary/10 py-16">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-1 rounded-lg">
              <span className="material-symbols-outlined text-primary text-xl">monitoring</span>
            </div>
            <h2 className="text-lg font-bold dark:text-white">
              FitTrack <span className="text-primary">Pro</span>
            </h2>
          </div>
          <div className="flex gap-8 text-sm text-slate-500 dark:text-slate-400">
            <Link className="hover:text-primary" href="#">
              Privacy Policy
            </Link>
            <Link className="hover:text-primary" href="#">
              Terms of Service
            </Link>
            <Link className="hover:text-primary" href="#">
              Contact Us
            </Link>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2024 FitTrack Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
