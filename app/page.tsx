import WaitlistForm from "@/components/WaitlistForm";
import BookDemoButton from "@/components/BookDemoButton";

// ── Shared primitives ──────────────────────────────────────────────────────

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block bg-[#e8f7f2] text-[#1D9E75] text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full mb-4">
      {children}
    </span>
  );
}

// ── Nav ────────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="/" className="font-bold text-xl text-gray-900">
          adepa<span className="text-[#1D9E75]">.</span>
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
          <a href="#features" className="hover:text-gray-900">Features</a>
          <a href="#how-it-works" className="hover:text-gray-900">How it works</a>
          <a href="#pricing" className="hover:text-gray-900">Pricing</a>
        </nav>
        <a
          href="#waitlist"
          className="bg-[#1D9E75] hover:bg-[#178a63] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          Join Waitlist
        </a>
      </div>
    </header>
  );
}

// ── Hero ───────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="bg-white pt-20 pb-24 px-4 sm:px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <Badge>Now taking early access</Badge>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-5">
          Turn every card swipe into a{" "}
          <span className="text-[#1D9E75]">customer relationship</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-8">
          Adepa is Nigeria's first AI loyalty engine built for independent retail. Know your customers,
          keep your Champions, and capture the revenue that was walking out the door.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#waitlist"
            className="bg-[#1D9E75] hover:bg-[#178a63] text-white font-semibold px-6 py-3 rounded-lg text-base transition-colors"
          >
            Join the Waitlist
          </a>
          <a
            href="#how-it-works"
            className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-6 py-3 rounded-lg text-base transition-colors"
          >
            See how it works
          </a>
        </div>

        {/* Social proof strip */}
        <p className="mt-10 text-sm text-gray-400">
          Built for pharmacies · supermarkets · boutiques · minimarts
        </p>
      </div>
    </section>
  );
}

// ── Features ───────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Know Every Customer",
    body: "Adepa automatically links card payments to customer profiles — even before they give you their phone number. Anonymous buyers become real customers, retroactively.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "Send Smart WhatsApp Messages",
    body: "AI-written messages go to the right segment at the right time — Champions get loyalty rewards, At-risk customers get win-back offers. All under 160 words, on brand, in Nigerian English.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Track What Actually Matters",
    body: "Revenue trends, segment shifts, anonymous card capture rate, and weekly AI-written owner reports — delivered every Monday morning to your WhatsApp before you open the store.",
  },
];

function Features() {
  return (
    <section id="features" className="bg-gray-50 py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <Badge>Features</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything your store needs to retain customers
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Built specifically for the realities of Nigerian independent retail — works with your
            existing POS, no complicated setup.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="w-10 h-10 bg-[#e8f7f2] text-[#1D9E75] rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How it works ───────────────────────────────────────────────────────────

const STEPS = [
  {
    num: "01",
    title: "Connect your POS data",
    body: "Upload your daily transaction CSV or connect directly. Setup takes 15 minutes and our team walks you through it live on WhatsApp.",
  },
  {
    num: "02",
    title: "AI scores every customer",
    body: "Adepa automatically segments your buyers by recency, frequency, and spend into Champions, Loyal, At-risk, and more — with no manual work from you.",
  },
  {
    num: "03",
    title: "Grow while you sleep",
    body: "Targeted WhatsApp campaigns go out automatically. Your weekly AI report lands before you open. Watch Champions stay loyal and At-risk customers return.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <Badge>How it works</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Up and running in 15 minutes
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            No technical team needed. If you can share a WhatsApp message, you can use Adepa.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <div key={step.num} className="relative">
              {i < STEPS.length - 1 && (
                <div className="hidden sm:block absolute top-6 left-full w-full h-px bg-gray-200 -translate-x-8 z-0" />
              )}
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#1D9E75] text-white rounded-xl flex items-center justify-center text-sm font-bold mb-4">
                  {step.num}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ────────────────────────────────────────────────────────────────

const PLANS = [
  {
    name: "Starter",
    price: "₦25,000",
    period: "/month",
    description: "Perfect for a single-location store just getting started.",
    features: [
      "Up to 500 tracked customers",
      "RFM segmentation (6 segments)",
      "WhatsApp message campaigns",
      "Basic analytics dashboard",
      "Email support",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    price: "₦65,000",
    period: "/month",
    description: "For established stores ready to take retention seriously.",
    features: [
      "Up to 2,000 tracked customers",
      "Advanced segments + cashier screen",
      "Unlimited WhatsApp campaigns",
      "Weekly AI owner report",
      "Anonymous card capture",
      "Priority WhatsApp support",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "₦150,000",
    period: "/month",
    description: "For multi-location retailers and franchise groups.",
    features: [
      "Unlimited customers",
      "Multi-store dashboard",
      "Custom AI report cadence",
      "API access",
      "Dedicated account manager",
      "Onboarding & training included",
    ],
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="bg-gray-50 py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <Badge>Pricing</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            No setup fees. No hidden charges. Cancel any time.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-6 flex flex-col ${
                plan.highlight
                  ? "bg-[#1D9E75] border-[#1D9E75] text-white"
                  : "bg-white border-gray-200 text-gray-900"
              }`}
            >
              {plan.highlight && (
                <span className="text-xs font-semibold uppercase tracking-wide bg-white text-[#1D9E75] rounded-full px-3 py-1 self-start mb-4">
                  Most popular
                </span>
              )}
              <h3 className={`font-bold text-xl mb-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-4 ${plan.highlight ? "text-green-100" : "text-gray-500"}`}>
                {plan.description}
              </p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.highlight ? "text-green-100" : "text-gray-400"}`}>
                  {plan.period}
                </span>
              </div>
              <ul className="flex-1 space-y-2.5 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-green-200" : "text-[#1D9E75]"}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.highlight ? "text-green-50" : "text-gray-600"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#waitlist"
                className={`block text-center text-sm font-semibold rounded-lg py-2.5 transition-colors ${
                  plan.highlight
                    ? "bg-white text-[#1D9E75] hover:bg-green-50"
                    : "border border-[#1D9E75] text-[#1D9E75] hover:bg-[#e8f7f2]"
                }`}
              >
                Get early access
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-400 mt-6">
          Waitlist members get 3 months free on Growth plan at launch.
        </p>
      </div>
    </section>
  );
}

// ── Waitlist section ───────────────────────────────────────────────────────

function WaitlistSection() {
  return (
    <section id="waitlist" className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-xl mx-auto text-center mb-10">
        <Badge>Early access</Badge>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Be first when we launch
        </h2>
        <p className="text-gray-500">
          We're onboarding stores one at a time to make sure every setup is smooth. Join the waitlist
          and we'll reach out on WhatsApp within 48 hours.
        </p>
      </div>
      <WaitlistForm />
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="font-bold text-white text-lg">
          adepa<span className="text-[#1D9E75]">.</span>
        </div>
        <p>© {new Date().getFullYear()} Adepa. Built in Nigeria.</p>
        <div className="flex gap-4">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#waitlist" className="hover:text-white">Waitlist</a>
        </div>
      </div>
    </footer>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <WaitlistSection />
      </main>
      <Footer />
      <BookDemoButton />
    </>
  );
}
