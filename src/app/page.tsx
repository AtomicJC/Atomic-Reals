import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-white text-[#2C3543]">
      {/* HERO */}
      <section className="bg-[#0C1A2A] text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl leading-tight">
              Professional Video Ads for Divorce & Family Law Firms
            </h1>
            <p className="mt-4 text-white/90">
              High-impact, ready-to-run campaigns that attract clients, build trust, and grow your firm.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="#contact" className="inline-flex px-5 py-3 rounded-xl bg-[#C8A24A] text-[#0C1A2A] font-semibold hover:brightness-110">
                Book Consultation
              </a>
              <a href="#packages" className="inline-flex px-5 py-3 rounded-xl border border-[#C8A24A] text-[#C8A24A] hover:bg-[#C8A24A]/10">
                See Packages
              </a>
            </div>
            <p className="mt-6 text-white/70 text-sm">Trusted by firms across the NY Metro area.</p>
          </div>
          <div className="rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-[0_10px_25px_-10px_rgba(0,0,0,.25)]">
            {/* Swap this with your own silent loop or a still image */}
            <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
              <source src="https://cdn.coverr.co/videos/coverr-working-late-6626/1080p.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="max-w-6xl mx-auto px-6 md:px-8 py-20">
        <h2 className="font-serif text-3xl md:text-4xl text-[#0C1A2A] text-center">Packages</h2>
        <p className="text-center mt-3 text-[#2C3543]/80">Start lean, then scale what works. Every package includes analytics.</p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <Card
            title="Tester Ad"
            price="$2,500 (one-time)"
            bullets={[
              "One professionally produced ad (15–60 seconds)",
              "Choose Emotional, Educational, or Testimonial style",
              "Customized script, visuals, and branding",
              "Basic performance report (views, engagement, CTR)",
              "Establishes your presence and a performance baseline",
            ]}
          />
          <Card
            title="Starter Pack"
            price="$5,000 (flat)"
            bullets={[
              "3 coordinated ads that work across platforms",
              "Scriptwriting, editing, and 2 rounds of revisions",
              "Performance dashboard + lead tracking (unique phone/URL)",
              "Builds visibility while identifying early lead drivers",
            ]}
          />
          <Card
            title="Long-Term Campaigns"
            price="3 mo $6.5k/mo · 6 mo $5.5k/mo · 12 mo $4.5k/mo"
            bullets={[
              "Revenue lift reviews and lead attribution",
              "Cost-per-lead and cost-per-client reporting",
              "Data-driven iteration: scale winners, replace underperformers",
              "Best for consistent visibility, predictable client flow, and ROI clarity",
            ]}
          />
        </div>
      </section>

      {/* APPROACH: AD SPEND & DISTRIBUTION */}
      <section id="approach" className="bg-slate-50/70">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl text-[#0C1A2A] text-center">Ad Spend & Distribution</h2>
          <p className="text-center mt-3 text-[#2C3543]/80">Scale responsibly — from organic to ROI-positive.</p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <Pill title="Start Organic" desc="Post to your site and social to build awareness and set benchmarks."/>
            <Pill title="Test Small Spends" desc="Run controlled budgets on Facebook, Instagram, and YouTube to find winners."/>
            <Pill title="Scale What Works" desc="Increase only in proven placements. Optimization grows with results."/>
          </div>

          <p className="mt-8 text-center text-sm text-[#2C3543]/70">
            Ad testing & optimization are included in every package. We begin lean and scale as performance becomes clear.
          </p>
        </div>
      </section>

      {/* RESULTS: ROI STAGES + WHY */}
      <section id="results" className="bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl text-[#0C1A2A] text-center">Understanding ROI Stages</h2>
          <p className="text-center mt-3 text-[#2C3543]/80">Short packages build the foundation; long-term campaigns bring ROI clarity.</p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <Panel title="Awareness" desc="Get seen in your market. Familiarity starts here." />
            <Panel title="Engagement" desc="See what resonates (views, CTR, inquiries)." />
            <Panel title="ROI Clarity" desc="Sustained campaigns reveal cost-per-lead and cost-per-client." />
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <CardMini title="Professional Quality" desc="Broadcast-level ads, not filler content." />
            <CardMini title="Impact Over Volume" desc="Every ad is designed to convert." />
            <CardMini title="Measurable Results" desc="From awareness to ROI clarity, with transparent reporting." />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-slate-50/70">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-20 grid md:grid-cols-3 gap-10 items-center">
          <div className="md:col-span-1">
            <div className="aspect-square bg-[#0C1A2A]/90 rounded-2xl shadow-[0_10px_25px_-10px_rgba(0,0,0,.25)] ring-1 ring-black/10 grid place-items-center text-[#C8A24A] text-4xl font-serif">
              JC
            </div>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-serif text-3xl md:text-4xl text-[#0C1A2A]">About Atomic Image</h2>
            <p className="mt-4 text-[#2C3543]/80">
              Led by John Cirabisi, Atomic Image brings decades of broadcast TV & film production to law-firm marketing.
              We craft high-impact, ready-to-run video ads that help divorce & family law firms build trust and attract the right clients.
            </p>
            <div className="mt-6">
              <a href="#contact" className="text-[#C8A24A] font-semibold">Let’s talk →</a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-20">
          <div className="bg-white rounded-2xl p-6 md:p-10 shadow-[0_10px_25px_-10px_rgba(0,0,0,.25)] ring-1 ring-black/5">
            <h2 className="font-serif text-3xl md:text-4xl text-[#0C1A2A]">Book a Consultation</h2>
            <p className="mt-2 text-[#2C3543]/80">No pressure. Tell us about your firm, and we’ll recommend a smart starting point.</p>

            {/* Replace action with your Formspree endpoint or API route */}
            <form className="mt-8 grid md:grid-cols-2 gap-6" action="https://formspree.io/f/your-form-id" method="POST">
              <Field label="Name" name="name" required />
              <Field label="Firm" name="firm" />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" />
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Notes</label>
                <textarea name="notes" rows={4} className="w-full rounded-lg border border-black/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#C8A24A]"></textarea>
              </div>
              <div className="md:col-span-2">
                <button className="w-full md:w-auto bg-[#C8A24A] text-[#0C1A2A] font-semibold px-6 py-3 rounded-xl hover:brightness-110 transition">
                  Send
                </button>
              </div>
            </form>

            <div className="mt-8 text-sm text-[#2C3543]/70">
              Prefer email? <a href="mailto:hello@atomicimage.com" className="text-[#C8A24A] font-semibold">hello@atomicimage.com</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0C1A2A] text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-10 grid md:grid-cols-3 gap-6 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 grid place-items-center">
              <span className="text-[#C8A24A] font-bold">Ai</span>
            </div>
            <span className="font-semibold">Atomic Image</span>
          </div>
          <nav className="flex gap-6 text-sm justify-center">
            <a href="#packages" className="hover:text-[#C8A24A]">Packages</a>
            <a href="#approach" className="hover:text-[#C8A24A]">Approach</a>
            <a href="#results" className="hover:text-[#C8A24A]">Results</a>
            <a href="#about" className="hover:text-[#C8A24A]">About</a>
            <a href="#contact" className="hover:text-[#C8A24A]">Contact</a>
          </nav>
          <div className="text-right text-sm text-white/70">
            © {new Date().getFullYear()} Atomic Image. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ---------- small components ---------- */

function Card({
  title, price, bullets,
}: { title: string; price: string; bullets: string[] }) {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_10px_25px_-10px_rgba(0,0,0,.25)] ring-1 ring-black/5">
      <h3 className="font-serif text-2xl">{title}</h3>
      <p className="mt-2 text-[#0C1A2A] font-semibold">{price}</p>
      <ul className="mt-4 space-y-3">{bullets.map((b, i) => <Bullet key={i}>{b}</Bullet>)}</ul>
      <div className="mt-6">
        <a href="#contact" className="inline-flex px-5 py-3 rounded-xl bg-[#C8A24A] text-[#0C1A2A] font-semibold hover:brightness-110">
          Book Consultation
        </a>
      </div>
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 text-[#C8A24A]">✓</span>
      <span>{children}</span>
    </li>
  );
}

function Pill({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white rounded-2xl p-6 ring-1 ring-black/5 shadow-[0_10px_25px_-10px_rgba(0,0,0,.25)]">
      <h3 className="font-semibold text-[#0C1A2A]">{title}</h3>
      <p className="mt-2 text-sm text-[#2C3543]/80">{desc}</p>
    </div>
  );
}

function Panel({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-slate-50 rounded-2xl p-6 ring-1 ring-black/5">
      <h3 className="font-semibold text-[#0C1A2A]">{title}</h3>
      <p className="mt-2 text-sm text-[#2C3543]/80">{desc}</p>
    </div>
  );
}

function CardMini({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white rounded-2xl p-6 ring-1 ring-black/5 shadow-[0_10px_25px_-10px_rgba(0,0,0,.25)]">
      <h4 className="font-semibold text-[#0C1A2A]">{title}</h4>
      <p className="mt-2 text-sm text-[#2C3543]/80">{desc}</p>
    </div>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <input type={type} name={name} required={required}
        className="w-full rounded-lg border border-black/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#C8A24A]" />
    </div>
  );
}