import Link from "next/link";
import { Zap, BarChart3, Calendar, Bot, ChevronRight, Check, Star, TrendingUp, Target, Flame } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Cursor glow handled via CSS */}
      
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 py-4 border-b border-border/50 backdrop-blur-md bg-background/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg">FitTrack <span className="text-primary">Pro</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
        </div>
        <Link
          href="/signup"
          className="btn-orange px-5 py-2 text-sm font-semibold rounded-full"
        >
          Get Started
        </Link>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 px-6">
        {/* bg orbs */}
        <div className="hero-orb w-[600px] h-[600px] bg-primary/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="hero-orb w-80 h-80 bg-orange-900/10 top-0 right-0" />
        <div className="hero-orb w-64 h-64 bg-orange-900/10 bottom-0 left-0" />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-orange mb-6 text-sm text-primary font-medium animate-fade-in">
            <Flame className="w-4 h-4 animate-streak-glow" />
            BMI & MEAL PLANNER
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-text mb-4 leading-tight animate-slide-up">
            Master Your<br />
            <span className="text-primary">Fitness Data</span>
          </h1>

          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Track your BMR, TDEE, and daily activity with precision. Unlock personalized insights to hit your body composition goals faster than ever.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link href="/signup" className="btn-orange px-8 py-4 text-base font-semibold rounded-full flex items-center gap-2">
              Start Your Journey
              <ChevronRight className="w-5 h-5" />
            </Link>
            <Link href="#features" className="px-8 py-4 text-base font-medium rounded-full border border-border text-text-secondary hover:text-primary hover:border-primary transition-all">
              Watch Demo
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-3 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex -space-x-2">
              {["A", "B", "C"].map((l, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center text-xs text-primary font-bold">
                  {l}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-text-secondary text-sm">Joined by 12k+ fitness enthusiasts</span>
          </div>

          {/* Floating dashboard preview */}
          <div className="mt-16 relative animate-float">
            <div className="glass-card rounded-2xl p-6 max-w-2xl mx-auto border border-primary/10 shadow-orange-lg">
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[
                  { label: "Daily Calories", value: "1,840", sub: "/ 2,300 kcal", icon: "🔥" },
                  { label: "Water Intake", value: "1.8L", sub: "/ 2.5 Liters", icon: "💧" },
                  { label: "Current Streak", value: "14 Days", sub: "Personal best: 21 days", icon: "⚡" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <div className="text-lg mb-1">{stat.icon}</div>
                    <div className="text-xs text-text-secondary">{stat.label}</div>
                    <div className="text-lg font-bold text-text">{stat.value}</div>
                    <div className="text-xs text-text-secondary">{stat.sub}</div>
                    <div className="progress-bar mt-2">
                      <div className="progress-fill" style={{ width: stat.label === "Daily Calories" ? "80%" : stat.label === "Water Intake" ? "72%" : "67%" }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-xs text-text-secondary text-center">Live dashboard preview</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-primary bg-primary/10 border border-primary/20 mb-4">
              CAPABILITIES
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text mb-4">
              Powerful Analytics at<br />Your Fingertips
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Everything you need to monitor your health and optimize your performance with professional-grade data science.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <BarChart3 className="w-6 h-6 text-primary" />,
                title: "Advanced Analytics",
                desc: "Deep dive into your metabolic data, TDEE fluctuations, and long-term caloric trends.",
              },
              {
                icon: <Calendar className="w-6 h-6 text-primary" />,
                title: "Smart Calendar",
                desc: "Schedule workouts and track consistency over time with automated weight logging reminders.",
              },
              {
                icon: <Bot className="w-6 h-6 text-primary" />,
                title: "AI Recommendations",
                desc: "Personalized meal and exercise plans dynamically adjusted based on your actual performance data.",
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-primary" />,
                title: "Progress Prediction",
                desc: "See your estimated timeline to reach your goal based on current trends and adherence.",
              },
              {
                icon: <Target className="w-6 h-6 text-primary" />,
                title: "Goal Intelligence",
                desc: "Auto-switching cut/bulk/maintain phases with plateau detection and adaptive calorie adjustment.",
              },
              {
                icon: <Flame className="w-6 h-6 text-primary" />,
                title: "Streak Engine",
                desc: "Daily streaks with grace day logic, weekly consistency scores, and motivational recovery system.",
              },
            ].map((f, i) => (
              <div
                key={f.title}
                className="glass-card rounded-xl p-6 hover:border-primary/20 hover:shadow-orange-sm transition-all group cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-text font-bold mb-2">{f.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-text mb-4">Choose Your Plan</h2>
            <p className="text-text-secondary">Scale in your fitness journey with the right tools.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Basic */}
            <div className="glass-card rounded-2xl p-8">
              <div className="text-text-secondary text-sm font-medium mb-2">Basic</div>
              <div className="text-5xl font-black text-text mb-1">$0</div>
              <div className="text-text-secondary text-sm mb-6">/month</div>
              <p className="text-text-secondary text-sm mb-6">Great for getting started</p>
              <ul className="space-y-3 mb-8">
                {["Basic BMR tracking", "Manual weight logging", "Community access"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-text-secondary">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block text-center py-3 rounded-full border border-border text-text hover:border-primary hover:text-primary transition-all font-semibold text-sm">
                Get Started
              </Link>
            </div>

            {/* Premium */}
            <div className="rounded-2xl p-8 relative overflow-hidden border border-primary/30 animate-glow-pulse" style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.08) 0%, rgba(249,115,22,0.03) 100%)" }}>
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold">
                MOST POPULAR
              </div>
              <div className="text-text-secondary text-sm font-medium mb-2">Premium</div>
              <div className="text-5xl font-black text-primary mb-1">$9.99</div>
              <div className="text-text-secondary text-sm mb-6">/month</div>
              <p className="text-text-secondary text-sm mb-6">For serious fitness optimization</p>
              <ul className="space-y-3 mb-8">
                {["Full TDEE analytics", "AI Personal Recommendations", "Ad-free experience", "Priority support & Coaching"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-text-secondary">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="btn-orange block text-center py-3 rounded-full text-sm font-semibold">
                Go Pro Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
            <div className="hero-orb w-64 h-64 bg-primary/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <h2 className="text-4xl font-black text-text mb-4 relative z-10">
              Ready to hit your<br />goals faster?
            </h2>
            <p className="text-text-secondary mb-8 relative z-10">
              Join thousands of athletes who have transformed their bodies using data-driven insights.
            </p>
            <Link href="/signup" className="btn-orange inline-flex items-center gap-2 px-10 py-4 text-base font-semibold rounded-full relative z-10">
              Start Free Trial Today
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-sm">FitTrack <span className="text-primary">Pro</span></span>
          </div>
          <div className="flex items-center gap-6 text-sm text-text-secondary">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact Us</a>
          </div>
          <div className="text-xs text-muted">© 2024 FitTrack Pro. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
