import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitTrack Pro – Your Personal Fitness OS",
  description:
    "Track BMR, calories, workouts, and streaks with AI-powered coaching. The next-generation personal fitness operating system.",
  keywords: "fitness tracker, BMR calculator, calorie tracking, workout planner, AI coach",
  openGraph: {
    title: "FitTrack Pro",
    description: "Your Personal Fitness Operating System",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-text antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
