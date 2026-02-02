import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Wrench,
  Truck,
  Building2,
  Home,
  Dumbbell,
  Factory,
  Shield,
  ClipboardList,
  BadgeDollarSign,
  Star,
} from "lucide-react";

/**
 * VendXpress – Full multi-page site (single-file React)
 * - Tailwind styles
 * - Page switcher nav (no router needed)
 *
 * To use your real logo:
 * - Put a file at /public/logo.png (or change LOGO_SRC below)
 */

const LOGO_SRC = "/logo.png";

// Brand palette (pulled from your logo)
const BRAND = {
  blue: "#0B4DA2",
  blueHover: "#0A4694",
  green: "#63B11B",
  greenHover: "#58A017",
  orange: "#F28C28",
  orangeHover: "#E6811E",
  dark: "#0B1220",
};

const SITE = {
  name: "VendXpress",
  tagline: "Fast. Smart. Vending.",
  serviceArea: "DFW Metroplex",
  phone: "682-294-3757",
  email: "maurice.pugh@vendxpress.org",
  website: "vendxpress.org",
};

const pages = [
  { key: "home", label: "Home" },
  { key: "services", label: "Services" },
  { key: "locations", label: "Locations" },
  { key: "about", label: "About" },
  { key: "contact", label: "Contact" },
];

const fade = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.25 },
};

function classNames(...c) {
  return c.filter(Boolean).join(" ");
}

function LogoMark({ size = 40, className = "" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className={classNames(
        "flex items-center justify-center rounded-2xl ring-1 ring-white/10 overflow-hidden",
        className
      )}
      style={{
        width: size,
        height: size,
        background: "rgba(255,255,255,0.04)",
      }}
      aria-label={`${SITE.name} logo`}
    >
      <img
        src={LOGO_SRC}
        alt={`${SITE.name} logo`}
        className="h-full w-full object-contain"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      />
      {!loaded ? (
        <span className="text-white font-black tracking-tight">VX</span>
      ) : null}
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function Button({ children, variant = "primary", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition active:scale-[0.99]";
  const styles =
    variant === "primary"
      ? "text-white hover:opacity-95"
      : variant === "ghost"
      ? "bg-white/5 text-white hover:bg-white/10 border border-white/10"
      : "text-[#0B1220] hover:opacity-95";

  return (
    <button
      className={classNames(base, styles, className)}
      style={
        variant === "primary"
          ? { background: `linear-gradient(90deg, ${BRAND.blue}, ${BRAND.green})` }
          : variant === "accent"
          ? { background: BRAND.orange }
          : undefined
      }
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={classNames(
        "rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.25)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      {eyebrow ? (
        <div className="mb-2 text-xs font-semibold tracking-widest text-white/60">
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-2xl font-extrabold text-white md:text-3xl">{title}</h2>
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-sm text-white/70 md:text-base">{subtitle}</p>
      ) : null}
    </div>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div>
        <div className="font-semibold text-white">{title}</div>
        <div className="mt-1 text-sm text-white/70">{text}</div>
      </div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="text-2xl font-extrabold text-white">{value}</div>
      <div className="mt-1 text-xs text-white/70">{label}</div>
    </div>
  );
}

function MiniTestimonial({ quote, name, role }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center gap-1" style={{ color: "rgba(242,140,40,0.85)" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4" />
        ))}
      </div>
      <p className="mt-3 text-sm text-white/80">“{quote}”</p>
      <div className="mt-3 text-xs text-white/60">
        <span className="font-semibold text-white/80">{name}</span> — {role}
      </div>
    </div>
  );
}

function TopBar({ page, setPage }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(11,18,32,0.85)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button
          className="flex items-center gap-3"
          onClick={() => {
            setPage("home");
            setOpen(false);
          }}
        >
          <LogoMark size={40} />
          <div className="text-left">
            <div className="text-sm font-extrabold text-white leading-tight">
              {SITE.name}
            </div>
            <div className="text-[11px] text-white/60 -mt-0.5">{SITE.serviceArea}</div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {pages.map((p) => (
            <button
              key={p.key}
              onClick={() => setPage(p.key)}
              className={classNames(
                "rounded-2xl px-3 py-2 text-sm transition",
                page === p.key
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              {p.label}
            </button>
          ))}
        </nav>

        <div className="hidden gap-2 md:flex">
          <a href={`tel:${SITE.phone}`}>
            <Button variant="ghost">
              <Phone className="h-4 w-4" /> {SITE.phone}
            </Button>
          </a>
          <Button
            onClick={() => setPage("contact")}
            className="shadow-[0_10px_30px_rgba(255,255,255,0.15)]"
          >
            Request Placement <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <button
          className="md:hidden rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Open menu"
        >
          Menu
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            {...fade}
            className="md:hidden border-t border-white/10 bg-slate-950"
          >
            <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-1">
              {pages.map((p) => (
                <button
                  key={p.key}
                  onClick={() => {
                    setPage(p.key);
                    setOpen(false);
                  }}
                  className={classNames(
                    "rounded-2xl px-3 py-2 text-left text-sm transition",
                    page === p.key
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {p.label}
                </button>
              ))}
              <div className="mt-2 flex gap-2">
                <a className="flex-1" href={`tel:${SITE.phone}`}>
                  <Button className="w-full" variant="ghost">
                    <Phone className="h-4 w-4" /> Call
                  </Button>
                </a>
                <button className="flex-1" onClick={() => {
                  setPage("contact");
                  setOpen(false);
                }}>
                  <Button className="w-full">Request Placement</Button>
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark size={40} />
              <div>
                <div className="text-sm font-extrabold text-white">{SITE.name}</div>
                <div className="text-xs text-white/60">{SITE.tagline}</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Fully managed, cash or cashless vending for properties across the {SITE.serviceArea}.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Pages</div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              {pages.map((p) => (
                <button
                  key={p.key}
                  className="text-left text-white/70 hover:text-white"
                  onClick={() => setPage(p.key)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Service Area</div>
            <div className="mt-3 text-sm text-white/70">
              Dallas • Fort Worth • Arlington • Irving • Grand Prairie • Plano • Mesquite • Garland
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Pill>
                <MapPin className="h-3.5 w-3.5" /> Local to DFW
              </Pill>
              <Pill>
                <CreditCard className="h-3.5 w-3.5" /> Cashless Ready
              </Pill>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Contact</div>
            <div className="mt-3 space-y-2 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> {SITE.phone}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> {SITE.email}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {SITE.serviceArea}
              </div>
            </div>
            <div className="mt-4">
              <Button onClick={() => setPage("contact")}>
                Request Placement <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
          <div>
            <span className="text-white/60">Pro tip:</span> Add your Google Business Profile + reviews for faster trust.
          </div>
        </div>
      </div>
    </footer>
  );
}

function HomePage({ setPage }) {
  return (
    <motion.div {...fade}>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-96 w-[760px] -translate-x-1/2 rounded-full blur-3xl" style={{ background: "rgba(11,77,162,0.22)" }} />
          <div className="absolute -bottom-40 right-0 h-96 w-[640px] rounded-full blur-3xl" style={{ background: "rgba(99,177,27,0.18)" }} />
          <div className="absolute -bottom-48 left-0 h-96 w-[520px] rounded-full blur-3xl" style={{ background: "rgba(242,140,40,0.14)" }} />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="flex flex-wrap gap-2">
                <Pill>
                  <MapPin className="h-3.5 w-3.5" /> Serving {SITE.serviceArea}
                </Pill>
                <Pill>
                  <CreditCard className="h-3.5 w-3.5" /> Cash + Cashless
                </Pill>
                <Pill>
                  <Wrench className="h-3.5 w-3.5" /> Fully Serviced
                </Pill>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Modern vending for your property—
                <span className="text-white/70"> installed and serviced by us.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
                {SITE.name} places clean, reliable vending machines at no cost to the property.
                We handle installation, restocking, maintenance, and fast support.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button onClick={() => setPage("contact")} className="w-full sm:w-auto">
                  Request a Machine <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" onClick={() => setPage("services")} className="w-full sm:w-auto">
                  See Services
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat value="0$" label="Install cost to property" />
                <Stat value="1–2x" label="Restocks per week (typ.)" />
                <Stat value="Tap" label="Apple/Google Pay ready" />
                <Stat value="DFW" label="Local operator" />
              </div>
            </div>

            <div className="relative">
              <Card className="p-0 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-white">What you get</div>
                    <Pill>
                      <Shield className="h-3.5 w-3.5" /> Reliable Service
                    </Pill>
                  </div>

                  <div className="mt-6 space-y-5">
                    <Feature
                      icon={Truck}
                      title="Fully stocked + managed"
                      text="We source popular snacks and drinks (and can include healthier options)."
                    />
                    <Feature
                      icon={CreditCard}
                      title="Cashless payments"
                      text="Cards + tap-to-pay reduce friction and typically boost sales."
                    />
                    <Feature
                      icon={Wrench}
                      title="Maintenance handled"
                      text="We service issues quickly and keep machines clean and running."
                    />
                    <Feature
                      icon={BadgeDollarSign}
                      title="Commission options"
                      text="Some properties prefer a small commission or flat monthly fee—your call."
                    />
                  </div>

                  <div className="mt-7 rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs font-semibold tracking-widest text-white/60">BEST FIT</div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-white/75">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4" /> Offices
                      </div>
                      <div className="flex items-center gap-2">
                        <Factory className="h-4 w-4" /> Warehouses
                      </div>
                      <div className="flex items-center gap-2">
                        <Home className="h-4 w-4" /> Apartments
                      </div>
                      <div className="flex items-center gap-2">
                        <Dumbbell className="h-4 w-4" /> Gyms
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 bg-slate-950/40 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm text-white/70">
                      Want a quick estimate for your property?
                    </div>
                    <Button onClick={() => setPage("contact")}>
                      Get Started <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <MiniTestimonial
              quote="Simple, clean setup. Residents love having snacks in the clubhouse."
              name="Property Manager"
              role="Apartment Community (DFW)"
            />
            <MiniTestimonial
              quote="Service is reliable and restocks are consistent. Great amenity for staff."
              name="Operations Lead"
              role="Warehouse (DFW)"
            />
            <MiniTestimonial
              quote="Cashless payments are a game changer—way more people buy."
              name="Office Admin"
              role="Office (DFW)"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <SectionTitle
          eyebrow="HOW IT WORKS"
          title="A simple process that property managers actually like"
          subtitle="No long sales cycle. We confirm fit, install the machine, and keep it stocked—done."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { n: "01", t: "Quick fit check", d: "We ask a few questions: foot traffic, placement area, and access." },
            { n: "02", t: "Install + label", d: "We install and add VendXpress contact/refund info on the machine." },
            { n: "03", t: "Stock + service", d: "We restock regularly, handle repairs, and keep everything clean." },
          ].map((s) => (
            <Card key={s.n}>
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold tracking-widest text-white/60">STEP {s.n}</div>
                <CheckCircle2 className="h-5 w-5 text-white/70" />
              </div>
              <div className="mt-3 text-lg font-bold text-white">{s.t}</div>
              <div className="mt-2 text-sm text-white/70">{s.d}</div>
            </Card>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

function ServicesPage({ setPage }) {
  const serviceCards = useMemo(
    () => [
      { icon: CreditCard, title: "Cashless Payments", text: "Tap-to-pay, chip, swipe. Helps increase usage and reduces cash-handling issues." },
      { icon: Truck, title: "Restocking & Inventory", text: "We restock on schedule and adjust products based on what actually sells at your location." },
      { icon: Wrench, title: "Maintenance & Repairs", text: "Fast response for jams, outages, and validator/card reader issues." },
      { icon: ClipboardList, title: "Reporting", text: "Optional monthly sales summaries and service logs upon request." },
      { icon: Shield, title: "Clean & Professional", text: "Machines are kept clean and labeled with simple support instructions." },
      { icon: BadgeDollarSign, title: "Commission Options", text: "Choose a small percentage, a flat monthly amount, or no commission (amenity-only)." },
    ],
    []
  );

  return (
    <motion.div {...fade} className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle eyebrow="SERVICES" title="Everything included—install, stock, service" subtitle="VendXpress is a fully managed vending partner. You get the amenity without the headache." />
      <div className="grid gap-4 md:grid-cols-3">
        {serviceCards.map((s) => (
          <Card key={s.title}>
            <Feature icon={s.icon} title={s.title} text={s.text} />
          </Card>
        ))}
      </div>
    </motion.div>
  );
}

function LocationsPage({ setPage }) {
  const locationTypes = [
    { icon: Home, title: "Apartments & Mobile Home Communities", bullets: ["Clubhouse, laundry rooms, fitness centers", "Resident-friendly pricing", "Amenity option with commission if desired"] },
    { icon: Factory, title: "Warehouses & Light Industrial", bullets: ["High-traffic break areas", "Fast restock schedules", "Great fit for shift workers"] },
    { icon: Building2, title: "Offices & Clinics", bullets: ["Convenience for staff + visitors", "Cashless preferred", "Clean, professional presentation"] },
    { icon: Dumbbell, title: "Gyms & Fitness", bullets: ["Water, sports drinks, protein snacks", "Healthier mixes available", "Small footprint placement"] },
  ];

  return (
    <motion.div {...fade} className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle eyebrow="LOCATIONS" title="Great fits across the DFW Metroplex" subtitle="We focus on high-traffic areas with easy access and a safe spot for the machine." />
      <div className="grid gap-4 md:grid-cols-2">
        {locationTypes.map((lt) => (
          <Card key={lt.title}>
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                <lt.icon className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-lg font-bold text-white">{lt.title}</div>
                <div className="mt-2 space-y-1 text-sm text-white/70">
                  {lt.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" /> {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-10">
        <Card>
          <div className="text-sm font-semibold text-white">Placement Requirements</div>
          <div className="mt-3 space-y-2 text-sm text-white/70">
            <div className="flex gap-2"><CheckCircle2 className="h-4 w-4" /> Standard outlet (110V)</div>
            <div className="flex gap-2"><CheckCircle2 className="h-4 w-4" /> Safe placement area</div>
            <div className="flex gap-2"><CheckCircle2 className="h-4 w-4" /> Reasonable access for service</div>
          </div>
          <div className="mt-5">
            <Button onClick={() => setPage("contact")} className="w-full">
              Check Fit <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

function AboutPage({ setPage }) {
  return (
    <motion.div {...fade} className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle eyebrow="ABOUT" title={`Local vending, run right—serving ${SITE.serviceArea}`} subtitle="We build long-term partnerships by keeping machines clean, stocked, and serviced on time." />
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <div className="text-sm font-semibold text-white">Our approach</div>
          <p className="mt-3 text-sm text-white/70">
            {SITE.name} is a local operator focused on quality locations, consistent service, and modern payment options.
          </p>
        </Card>
        <Card>
          <div className="text-sm font-semibold text-white">Owners</div>
          <div className="mt-3 space-y-3 text-sm text-white/70">
            <div><div className="font-semibold text-white">Maurice Pugh</div><div className="text-white/60">Co-Founder</div></div>
            <div className="border-t border-white/10 pt-3"><div className="font-semibold text-white">Angel Ball</div><div className="text-white/60">Co-Founder</div></div>
          </div>
          <div className="mt-6">
            <Button onClick={() => setPage("contact")} className="w-full">
              Contact Us <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", propertyType: "Apartments", city: "", message: "" });
  const [sent, setSent] = useState(false);

  function update(k, v) { setForm((s) => ({ ...s, [k]: v })); }
  function submit(e) { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3500); }

  return (
    <motion.div {...fade} className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle eyebrow="CONTACT" title="Request vending placement" subtitle="Tell us a little about your property. We’ll reply with next steps and a quick fit check." />
      <Card>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Your name"><input className={inputClass} value={form.name} onChange={(e) => update("name", e.target.value)} required /></Field>
            <Field label="Company / Property"><input className={inputClass} value={form.company} onChange={(e) => update("company", e.target.value)} required /></Field>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Email"><input type="email" className={inputClass} value={form.email} onChange={(e) => update("email", e.target.value)} required /></Field>
            <Field label="Phone"><input className={inputClass} value={form.phone} onChange={(e) => update("phone", e.target.value)} /></Field>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Property type">
              <select className={inputClass} value={form.propertyType} onChange={(e) => update("propertyType", e.target.value)}>
                {["Apartments","Mobile Home Community","Office","Warehouse","Gym","Medical / Clinic","Other"].map((t) => (<option key={t} value={t}>{t}</option>))}
              </select>
            </Field>
            <Field label="City (DFW)"><input className={inputClass} value={form.city} onChange={(e) => update("city", e.target.value)} /></Field>
          </div>
          <Field label="Tell us about your placement area + foot traffic"><textarea className={classNames(inputClass, "min-h-[120px]")} value={form.message} onChange={(e) => update("message", e.target.value)} /></Field>
          <Button type="submit">Submit Request <ArrowRight className="h-4 w-4" /></Button>
          <AnimatePresence>
            {sent ? (
              <motion.div {...fade} className="rounded-3xl border border-white/10 p-4 text-sm text-white" style={{ background: "rgba(99,177,27,0.12)", borderColor: "rgba(99,177,27,0.35)" }}>
                Thanks! Your request was captured (demo). Hook this form to email or a CRM to receive leads.
              </motion.div>
            ) : null}
          </AnimatePresence>
        </form>
      </Card>
    </motion.div>
  );
}

const inputClass = "w-full rounded-2xl border border-white/10 bg-slate-950/50 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none focus:ring-2 focus:ring-white/20";

function Field({ label, children }) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold tracking-wide text-white/70">{label}</span>
      {children}
    </label>
  );
}

function PageShell({ page, setPage }) {
  return (
    <div className="min-h-screen text-white" style={{ background: BRAND.dark, "--vx-blue": BRAND.blue, "--vx-green": BRAND.green, "--vx-orange": BRAND.orange }}>
      <TopBar page={page} setPage={setPage} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div key={page} {...fade}>
            {page === "home" ? <HomePage setPage={setPage} /> : null}
            {page === "services" ? <ServicesPage setPage={setPage} /> : null}
            {page === "locations" ? <LocationsPage setPage={setPage} /> : null}
            {page === "about" ? <AboutPage setPage={setPage} /> : null}
            {page === "contact" ? <ContactPage /> : null}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  return <PageShell page={page} setPage={setPage} />;
}
