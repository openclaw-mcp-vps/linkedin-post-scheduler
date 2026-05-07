export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-sm font-medium">
          AI-Powered Scheduling
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Schedule LinkedIn Posts at{" "}
          <span className="text-[#58a6ff]">Optimal Times</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Stop guessing when to post. Our AI analyzes your audience activity and
          suggests the perfect time to publish — plus rewrites your drafts for
          maximum engagement.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started for $12/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📅</div>
            <h3 className="font-semibold text-white mb-1">Smart Scheduling</h3>
            <p className="text-sm text-[#8b949e]">AI picks the best time slots based on when your followers are most active.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">✍️</div>
            <h3 className="font-semibold text-white mb-1">Content Suggestions</h3>
            <p className="text-sm text-[#8b949e]">Get AI-powered rewrites and hooks that boost impressions and comments.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-white mb-1">Analytics Dashboard</h3>
            <p className="text-sm text-[#8b949e]">Track post performance and refine your strategy with clear insights.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited scheduled posts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> AI content improvement</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Optimal timing analysis</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> LinkedIn OAuth integration</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Performance analytics</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start Scheduling Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the AI find the best posting time?</h3>
            <p className="text-sm text-[#8b949e]">We analyze your LinkedIn audience's activity patterns — when they like, comment, and share — and recommend windows with the highest engagement probability.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my LinkedIn account safe?</h3>
            <p className="text-sm text-[#8b949e]">Yes. We use official LinkedIn OAuth 2.0 and only request the minimum permissions needed to schedule and publish posts on your behalf.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-sm text-[#8b949e]">Absolutely. Cancel with one click from your billing portal — no questions asked, no hidden fees.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-sm text-[#8b949e]">
        © {new Date().getFullYear()} LinkedIn Post Scheduler. All rights reserved.
      </footer>
    </main>
  );
}
