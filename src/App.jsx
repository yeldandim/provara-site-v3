export default function App() {
  const services = [
    "Project Controls",
    "Scheduling",
    "Claims & Dispute Support",
    "Construction Advisory",
  ];

  const clients = [
    "Owners & Developers",
    "General Contractors",
    "Subcontractors",
    "Institutions",
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <img src="/logo-full.jpg" alt="Provara" className="h-16 lg:h-20 w-auto object-contain" />

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-600">
            <a href="#services">Capabilities</a>
            <a href="#clients">Clients</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="mailto:info@provarausa.com"
            className="rounded-full bg-black px-5 py-3 text-sm font-bold text-white hover:bg-[#f5820b] hover:text-black transition">
            Start a Review
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute right-[-10%] top-[-20%] h-[35rem] w-[35rem] rounded-full bg-[#f5820b]/10 blur-3xl"></div>
        <div className="absolute left-[-10%] bottom-[-25%] h-[35rem] w-[35rem] rounded-full bg-zinc-900/5 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-zinc-600">
              Project Controls • Scheduling • Claims • Construction Advisory
            </div>

            <h1 className="mt-8 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl lg:leading-[0.92]">
              Control the project before the project controls you.
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-600">
              Provara provides project controls, scheduling, claims support, and construction advisory for owners, general contractors, and subcontractors who need clarity, accountability, and defensible control.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <img src="/vision-aligned.jpg" className="h-28 rounded-2xl border border-zinc-200 shadow-sm" />
              <img src="/value-assured.jpg" className="h-28 rounded-2xl border border-zinc-200 shadow-sm" />
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact"
                className="rounded-full bg-[#f5820b] px-7 py-4 text-sm font-black text-black shadow-lg">
                Request Project Review
              </a>

              <a href="#services"
                className="rounded-full border border-zinc-300 px-7 py-4 text-sm font-black text-black">
                View Capabilities
              </a>
            </div>
          </div>

          <div className="rounded-[3rem] border border-zinc-200 bg-zinc-950 p-10 shadow-2xl">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-black p-10 min-h-[38rem] flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,130,11,0.22),transparent_42%)]"></div>

              <img src="/logo-monogram.jpg"
                alt="VA"
                className="relative z-10 w-[24rem] animate-float object-contain drop-shadow-[0_0_40px_rgba(245,130,11,0.25)]" />

              <div className="absolute bottom-8 left-8 right-8 rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
                <div className="text-xs font-black uppercase tracking-[0.28em] text-[#f5820b]">
                  Provara Control Layer
                </div>

                <div className="mt-3 text-3xl font-semibold tracking-tight text-white">
                  One view. Better decisions.
                </div>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  Cost, schedule, claims, documentation, risk, and coordination brought into focus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-6 py-7">
          <img src="/linear-tagline.jpg" className="h-14 object-contain" />
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-4xl">
          <div className="text-xs font-black uppercase tracking-[0.28em] text-[#f5820b]">
            Capabilities
          </div>

          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            Built for control, not just reporting.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {services.map((service) => (
            <div key={service}
              className="rounded-[2.5rem] border border-zinc-200 bg-white p-10 shadow-sm hover:border-[#f5820b]/40 hover:shadow-xl transition">
              <div className="mb-6 h-1.5 w-16 rounded-full bg-[#f5820b]"></div>

              <h3 className="text-3xl font-semibold tracking-tight">
                {service}
              </h3>
            </div>
          ))}
        </div>
      </section>

      <section id="clients" className="bg-zinc-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-xs font-black uppercase tracking-[0.28em] text-[#f5820b]">
            Who We Serve
          </div>

          <h2 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            Built for every stakeholder that needs stronger project control.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {clients.map((client) => (
              <div key={client}
                className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8">
                <div className="text-lg font-semibold">{client}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-zinc-950 p-12 text-white shadow-2xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="text-xs font-black uppercase tracking-[0.28em] text-[#f5820b]">
                Start Here
              </div>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
                Bring control back to the project.
              </h2>
            </div>

            <form action="mailto:info@provarausa.com"
              method="post"
              encType="text/plain"
              className="grid gap-4">

              <input type="text"
                placeholder="Name / Company"
                className="rounded-2xl border border-white/10 bg-white/10 p-4 text-white" />

              <input type="text"
                placeholder="Project Type"
                className="rounded-2xl border border-white/10 bg-white/10 p-4 text-white" />

              <textarea
                placeholder="Brief project description"
                className="min-h-[12rem] rounded-2xl border border-white/10 bg-white/10 p-4 text-white"></textarea>

              <button
                type="submit"
                className="rounded-2xl bg-[#f5820b] px-6 py-4 text-sm font-black text-black">
                Open Email Draft
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
