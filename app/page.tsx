export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Health Tracking for Professionals &amp; Athletes
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Calculate How Sleep Debt<br />
          <span className="text-[#58a6ff]">Compounds Against You</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Track your sleep patterns, quantify cumulative sleep debt, and see the real impact on your cognitive performance, productivity, and health — with science-backed recovery plans.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors duration-150"
        >
          Start Recovering — $8/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Cancel anytime. No credit card required for trial.</p>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          <div>
            <p className="text-2xl font-bold text-white">40%</p>
            <p className="text-xs text-[#8b949e] mt-1">Cognitive drop after 6 nights of 6h sleep</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">11 days</p>
            <p className="text-xs text-[#8b949e] mt-1">Average full recovery time from debt</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">3x</p>
            <p className="text-xs text-[#8b949e] mt-1">Higher injury risk with chronic sleep loss</p>
          </div>
        </div>

        {/* Feature list */}
        <ul className="mt-10 text-left space-y-3 max-w-md mx-auto">
          {[
            "Daily sleep logging with debt accumulation tracking",
            "Performance impact score across focus, mood & reaction time",
            "Personalized recovery schedule with nap & bedtime targets",
            "Weekly trend charts and export to CSV",
          ].map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-[#c9d1d9]">
              <span className="mt-0.5 text-[#58a6ff] font-bold">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="border border-[#58a6ff]/40 rounded-2xl p-8 bg-[#161b22] text-center shadow-lg shadow-[#58a6ff]/5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$8</p>
          <p className="text-sm text-[#8b949e] mb-6">per month, billed monthly</p>
          <ul className="text-sm text-left space-y-2 mb-8">
            {[
              "Unlimited sleep log entries",
              "Advanced debt compound algorithm",
              "Performance & health impact dashboard",
              "Recovery plan generator",
              "Data export & integrations",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-150"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How is sleep debt calculated?",
              a: "We use a validated two-process model: your personal sleep need baseline minus actual sleep, compounded daily. The algorithm accounts for partial recovery and circadian rhythm shifts.",
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel with one click from your account dashboard. You keep access until the end of your billing period with no questions asked.",
            },
            {
              q: "Is my sleep data private and secure?",
              a: "Absolutely. Your data is encrypted at rest and in transit, never sold to third parties, and you can export or delete it at any time.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl p-5 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Sleep Debt Compound Calculator. All rights reserved.
      </footer>
    </main>
  )
}
