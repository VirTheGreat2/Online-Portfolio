import Image from "next/image";
import Link from "next/link";
import ParallaxWrapper from "@/components/ParallaxWrapper";
import ScrollIndicator from "@/components/ScrollIndicator";
import ThreeDCard from "@/components/ThreeDCard";
import Scroll3DReveal from "@/components/Scroll3DReveal";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import GeometricBackground from "@/components/GeometricBackground";
import SectionSnap from "@/components/SectionSnap";
import ProjectsSection from "@/components/ProjectsSection";
import SocialLinks from "@/components/SocialLinks";
import EmailButton from "@/components/EmailButton";
import { brand } from "@/lib/brand";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  Mail,
  Workflow,
} from "lucide-react";

function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="max-w-2xl space-y-3">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">{title}</h2>
      {text && <p className="text-neutral-400 text-base leading-relaxed">{text}</p>}
    </div>
  );
}

const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

const promises = [
  "Clear scope and written quote before work begins",
  "You own the code, content, and accounts",
  "Support and updates available after launch",
];

const services = [
  { icon: Globe, title: "Custom websites", text: "Fast, responsive websites tailored to your business and your customers." },
  { icon: LayoutDashboard, title: "Business applications", text: "Practical tools for managing customers, inventory, and daily operations." },
  { icon: Workflow, title: "Business automation", text: "Reliable workflows that replace repetitive admin work and reporting." },
  { icon: LifeBuoy, title: "Maintenance and support", text: "Hosting, updates, and fixes so your site and systems stay healthy." },
];

const steps = [
  { title: "Discover", text: "We learn your goals, users, and constraints, then agree on scope and price." },
  { title: "Design", text: "You review layouts and visual direction before any code is written." },
  { title: "Build", text: "Development in short cycles, with a working preview you can test along the way." },
  { title: "Launch and support", text: "Deployment, handover, and ongoing maintenance when you need it." },
];

const projects = [
  {
    id: "1",
    title: "Project P.A.W.S. – National University East Ortigas Facility Management System",
    description: "Developed as a dedicated capstone project by students for National University East Ortigas, Project P.A.W.S. is a comprehensive facility management and campus operations platform designed to streamline how maintenance requests, classroom resources, and campus infrastructure issues are reported, tracked, and resolved.\n\nThe platform bridges the gap between the student body, faculty, and facilities management personnel through an intuitive, role-based digital portal. Students and staff can easily log in with institutional credentials, submit detailed incident or maintenance reports with location specifics, and track the real-time resolution status of their requests. Meanwhile, administrators gain access to centralized monitoring tools, priority queuing, account management directories, and historical audit logs to ensure campus facilities remain safe, clean, and fully operational. Styled in official National University Blue and Gold branding with a warm, accessible interface, Project P.A.W.S. fosters a more responsive, organized, and connected campus community.",
    category: "Capstone Project / Institutional Web Application",
    image: "/project_1.png",
    live_url: "https://project-paws-nueo.vercel.app/",
  },
  {
    id: "2",
    title: "JLAB Fitness Gym Management System (Cainta, Rizal)",
    description: "Managing a local gym shouldn't feel like drowning in paperwork and spreadsheets. Built specifically for JLAB Fitness Gym right here in Cainta, Rizal, this all-in-one web application is designed to take the chaos out of daily gym operations and turn it into a smooth, profitable business.\n\nBefore this system, tracking memberships, renewals, and daily revenues meant dealing with messy logbooks and missed follow-ups, which inevitably led to lost revenue and frustrated members. This platform transforms how the gym runs by automating the heavy lifting and giving owners and staff total clarity over their business health.\n\nHere is everything this application does to help run the gym effortlessly:\n\n• Real-Time Financial & Business Dashboard: Gives gym owners an instant snapshot of active members, estimated monthly revenue, and annual growth projections. It also highlights memberships expiring within the next 7 days, so staff can reach out for renewals before members drop off.\n• Complete Member Directory & Profile Management: Allows staff to easily add, update, and manage member profiles, contact numbers, join dates, and payment methods (like Cash or GCash). It also tracks member statuses—whether active, expiring, or expired—along with infraction logs and secure admin-controlled ban/unban mechanisms.\n• Flexible Subscription Plans & Custom Pricing Badges: Makes it simple to set up different membership tiers (Standard, Student, VIP, or Daily passes) and apply custom discount badges (such as student discounts) automatically during sign-ups.\n• Proactive Retention & Renewal Hub: Automatically flags members whose subscriptions are nearing expiration or overdue, helping staff run targeted renewal reminders and win-back messages to keep retention rates high.\n• Custom Branding & Automated Operating Schedules: Lets gym management update the gym's branding, set weekly operating hours, and manage special holiday or closed dates. The system automatically cle...",
    category: "Business Web Application",
    images: [
      { src: "/project_2_a.png", label: "log in/sign up page" },
      { src: "/project_2_b.png", label: "admin interface" },
      { src: "/project_3_c.png", label: "user/gym member interface" },
    ],
    live_url: "https://jlab-fitness-gym.vercel.app/",
  },
  {
    id: "3",
    title: "Coming Soon",
    description: "New project under development. Stay tuned.",
    category: "Upcoming",
  },
];

const faqs = [
  { q: "How much does a project cost?", a: "Pricing depends on scope. After a short discovery call you receive a written quote with deliverables and a timeline." },
  { q: "How long does a project take?", a: "Most websites take a few weeks. Larger business applications are planned in phases, and your quote includes the schedule." },
  { q: "Do I own the website and its code?", a: "Yes. When the project is complete, the source code, content, and accounts are handed over to you." },
  { q: "Do you offer support after launch?", a: "Yes. Maintenance plans cover updates, backups, monitoring, and small changes." },
];

export default function Home() {
  return (
    <ParallaxWrapper>
      <GeometricBackground />
      <ScrollIndicator />
      <SectionSnap />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 relative overflow-x-hidden" suppressHydrationWarning>
        <header className="flex items-center justify-between gap-4 relative z-30">
          <Link href="/" className="flex items-center gap-3" aria-label={`${brand.name} home`}>
            <span className="w-9 h-9 rounded-xl overflow-hidden bg-black flex items-center justify-center border border-red-400/40 shrink-0 relative">
              <Image src="/logo.jpg" alt={brand.name} fill className="object-cover" sizes="36px" />
            </span>
            <span className="text-white font-extrabold tracking-tight text-lg">{brand.name}</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-300 absolute left-1/2 -translate-x-1/2" aria-label="Main">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="px-4 min-h-[44px] rounded-xl border border-red-500/40 bg-black/80 hover:bg-red-950/40 text-white text-sm font-semibold transition-colors flex items-center"
          >
            Start a project
          </a>
        </header>

        <main className="space-y-20 sm:space-y-28 lg:space-y-36" suppressHydrationWarning>
          <Scroll3DReveal direction="up">
            <section data-snap-section className="flex flex-col items-center text-center max-w-4xl mx-auto relative max-md:min-h-[85vh] max-md:flex max-md:flex-col max-md:justify-center pt-20 sm:pt-24 lg:pt-32">
              <div className="absolute top-[30%] sm:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[200px] sm:w-[500px] sm:h-[300px] bg-red-600/10 rounded-full blur-[70px] sm:blur-[100px] pointer-events-none" />

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1] mb-6">
                Websites &{" "}
                <span className="gradient-text-red drop-shadow-[0_0_20px_rgba(239,68,68,0.4)] inline">
                  Web Applications,
                </span>{" "}
                built and supported end to end.
              </h1>
              <p className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                {brand.name} is a web development studio for growing businesses. We plan, build, and maintain the websites, web apps, and automations behind your daily operations.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-12">
                <a
                  href="#contact"
                  className="px-8 py-4 min-h-[44px] rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-[0_0_25px_rgba(239,68,68,0.4)] transition-all flex items-center justify-center border border-red-400/40"
                >
                  Start a project
                </a>
                <a
                  href="#work"
                  className="px-8 py-4 min-h-[44px] rounded-xl bg-black/80 hover:bg-red-950/40 text-neutral-200 hover:text-white border border-red-500/35 hover:border-red-500/70 font-semibold text-sm transition-all backdrop-blur-md flex items-center justify-center"
                >
                  See our work
                </a>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-8 w-full text-left">
                {promises.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-neutral-300 leading-relaxed">
                    <Check className="w-4 h-4 mt-0.5 text-red-500 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Scroll3DReveal>

          <Scroll3DReveal direction="up">
            <section id="services" data-snap-section className="scroll-mt-28 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16 relative z-10 max-md:min-h-[85vh] max-md:flex max-md:flex-col max-md:justify-center">
              <SectionHeading title="What we build" text="From a first website to the systems that run your operations." />
              <div className="divide-y divide-red-500/20 border-y border-red-500/20">
                {services.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-4 py-6">
                    <Icon className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
                      <p className="text-neutral-400 text-sm leading-relaxed">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Scroll3DReveal>

          <Scroll3DReveal direction="up">
            <CapabilitiesSection />
          </Scroll3DReveal>

          <Scroll3DReveal direction="up">
            <section id="work" data-snap-section className="scroll-mt-28 space-y-8 relative z-10 max-md:min-h-[85vh] max-md:flex max-md:flex-col max-md:justify-center">
              <SectionHeading title="Selected Works" text="Recent systems and websites delivered for business clients." />
              <ProjectsSection projects={projects} />
            </section>
          </Scroll3DReveal>

          <Scroll3DReveal direction="up">
            <section id="process" data-snap-section className="scroll-mt-28 space-y-8 relative z-10 max-md:min-h-[85vh] max-md:flex max-md:flex-col max-md:justify-center">
              <SectionHeading title="How a project runs?" text="A simple, predictable process so you always know what happens next." />
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {steps.map((s, i) => (
                  <li key={s.title} className="p-5 rounded-2xl bg-black/90 border border-red-500/25">
                    <span className="text-red-500 font-mono text-sm font-bold">{i + 1}</span>
                    <h3 className="text-lg font-bold text-white mt-2 mb-1.5">{s.title}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{s.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Scroll3DReveal>

          <Scroll3DReveal direction="up">
            <section id="faq" data-snap-section className="scroll-mt-28 max-w-3xl mx-auto w-full space-y-8 relative z-10 max-md:min-h-[85vh] max-md:flex max-md:flex-col max-md:justify-center">
              <SectionHeading title="Common Question" />
              <div className="divide-y divide-red-500/20 border-y border-red-500/20">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-white font-semibold [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown className="w-5 h-5 text-red-500 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-neutral-400 text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </Scroll3DReveal>

          <footer id="contact" data-snap-section className="scroll-mt-28 pt-6 sm:pt-16 pb-3 sm:pb-6 border-t border-red-500/30 relative z-20">
            <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 mb-6 sm:mb-10 bg-black/95 border border-red-500/35 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-8 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
              <div className="space-y-2 sm:space-y-3 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Tell us about your project</h2>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                  Share what you need and we reply within one business day with next steps and a rough timeline.
                </p>
              </div>
              <EmailButton />
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl overflow-hidden bg-black flex items-center justify-center border border-red-400/40 shrink-0 relative">
                    <Image src="/logo.jpg" alt={brand.name} fill className="object-cover" sizes="32px" />
                  </span>
                  <span className="text-white font-extrabold tracking-tight text-base">{brand.name}</span>
                </div>
                <p className="text-neutral-400 text-xs">{brand.descriptor}</p>
              </div>

              <div className="flex flex-nowrap items-center gap-4 sm:gap-6 shrink-0 overflow-x-auto max-w-full pb-1">
                <SocialLinks />

                <nav className="flex flex-nowrap items-center gap-4 sm:gap-6 text-sm text-neutral-400 shrink-0" aria-label="Footer">
                  {nav.map((item) => (
                    <a key={item.href} href={item.href} className="hover:text-white transition-colors whitespace-nowrap shrink-0">
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-neutral-900 text-xs font-mono text-neutral-500">
              © {new Date().getFullYear()} {brand.name}. All rights reserved.
            </p>
          </footer>
        </main>
      </div>
    </ParallaxWrapper>
  );
}
