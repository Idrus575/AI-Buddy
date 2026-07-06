import { FeatureCard } from "@/features/landing/components/FeatureCard";

const features = [
  {
    title: "Voice-first practice",
    description:
      "Have natural conversations that help Telugu speakers build confidence in everyday English.",
    icon: "🎙️",
    accent: "bg-sky-100 text-sky-700",
  },
  {
    title: "Real-time feedback",
    description:
      "Get guidance on pronunciation, grammar, and clarity as your conversation unfolds.",
    icon: "✨",
    accent: "bg-blue-100 text-blue-700",
  },
  {
    title: "Personal growth path",
    description:
      "Track progress over time with focused lessons and milestones designed for steady improvement.",
    icon: "📈",
    accent: "bg-indigo-100 text-indigo-700",
  },
];

const roadmap = [
  "Clerk authentication for secure sign-in",
  "PostgreSQL storage for progress and sessions",
  "OpenAI-powered coaching and lesson generation",
  "WebSocket-driven live conversation experiences",
];

export function MarketingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-lg font-semibold shadow-lg">
              AB
            </div>
            <div>
              <p className="text-lg font-semibold">AI Buddy</p>
              <p className="text-sm text-sky-100">Speak English with confidence</p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-sky-100 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#future" className="transition hover:text-white">
              Roadmap
            </a>
          </nav>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-24 lg:pt-12">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-sky-100">
              Built for Telugu speakers learning English
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Practice real conversations with an AI companion that feels human.
            </h1>
            <p className="mt-6 text-lg leading-8 text-sky-50/90">
              AI Buddy helps you improve pronunciation, confidence, and flow through warm,
              guided voice conversations that grow with you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-sky-700 transition hover:bg-sky-50"
              >
                Start Speaking
              </a>
              <a
                href="#future"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/20"
              >
                Explore the roadmap
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] bg-white p-6 text-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Today&apos;s session</p>
                  <p className="text-xl font-semibold">Confidence boost</p>
                </div>
                <div className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
                  Live prep
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">AI Buddy</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    “Tell me about your day in English, and I’ll help you sound more natural.”
                  </p>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4">
                  <p className="text-sm font-semibold text-sky-700">Suggested focus</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Practice short answers, reduce hesitation, and build pronunciation fluency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="features" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
              Why AI Buddy
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              A calm, intelligent space to speak better English every day.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              The experience is intentionally simple and scalable so future voice, coaching,
              and account features can grow without changing the core product.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <section id="future" className="bg-white/80">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                Future-ready foundation
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Ready for authentication, data, AI, and real-time experiences.
              </h2>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <ul className="space-y-4">
                {roadmap.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
                    <span className="mt-0.5 text-sky-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 AI Buddy. Designed for confident English communication.</p>
          <div className="flex gap-4">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#future" className="transition hover:text-white">
              Roadmap
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
