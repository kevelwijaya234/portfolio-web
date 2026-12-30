import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, Bot, Code2, Database, FolderOpen, Network, Palette, Sparkles, Wand2 } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import RevealOnScroll from "../components/RevealOnScroll";
import { getProjects } from "../services/api";

function FigmaGlyph({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" />
      <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" />
      <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
      <circle cx="15" cy="12" r="3" />
    </svg>
  );
}

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Accessible, responsive React & TypeScript interfaces deployed with zero-downtime CI/CD on Vercel.",
  },
  {
    icon: Database,
    title: "Database & Supabase",
    description: "Normalized PostgreSQL schemas, Row-Level Security policies, Edge Functions, and real-time sync.",
  },
  {
    icon: Network,
    title: "System Analysis",
    description: "BPMN process mapping, UML/ERD modeling, and requirements engineering tailored to business goals.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Editorial design systems, high-contrast typography, and interactive Figma prototypes built for clarity.",
  },
];

const WORKFLOW_TOOLS = [
  { name: "Gemini", icon: Sparkles },
  { name: "Stitch.ai", icon: Wand2 },
  { name: "Figma", icon: FigmaGlyph },
  { name: "Claude", icon: Bot },
];

function FeaturedSkeleton() {
  return (
    <div className="rounded-2xl bg-champagne/55 border border-taupe/60 p-4 animate-pulse">
      <div className="rounded-xl bg-taupe/35 aspect-[16/10]" />
      <div className="pt-4 space-y-3">
        <div className="h-5 w-3/4 rounded bg-taupe/40" />
        <div className="h-3 w-full rounded bg-taupe/30" />
        <div className="h-3 w-5/6 rounded bg-taupe/30" />
        <div className="flex gap-2 pt-2">
          <div className="h-5 w-14 rounded-full bg-cream" />
          <div className="h-5 w-16 rounded-full bg-cream" />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadFeatured() {
      try {
        setLoading(true);
        setError("");
        const data = await getProjects();
        if (active) {
          setProjects(data.slice(0, 3));
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to fetch featured projects.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadFeatured();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <p className="editorial-enter text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon/85">Information Systems Student &amp; Full-Stack Web Developer</p>

            <h1 className="editorial-enter mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-tight text-burgundy" style={{ animationDelay: "100ms" }}>
              Kevel Apriansyah Wijaya — Architecting Thoughtful Web Systems.
            </h1>

            <p className="editorial-enter mt-6 max-w-xl text-base leading-relaxed text-burgundy/75" style={{ animationDelay: "200ms" }}>
              Bridging structured information systems analysis with modern full-stack engineering. I design and deploy scalable web applications powered by React, Supabase, and Vercel.
            </p>

            <div className="editorial-enter mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "300ms" }}>
              <Link
                to="/projects"
                className="group/cta inline-flex items-center gap-2 rounded-lg bg-maroon px-6 py-3 text-sm font-semibold text-cream hover:bg-burgundy hover:shadow-[0_10px_24px_-12px_rgba(83,27,36,0.4)] transition-all duration-300 ease-out"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover/cta:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-taupe bg-cream/70 px-6 py-3 text-sm font-semibold text-burgundy hover:bg-champagne hover:border-[#6A2931] transition-colors duration-300 ease-out"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right Portrait Frame */}
          <div className="lg:col-span-5">
            <div
              className="editorial-enter max-w-md mx-auto lg:ml-auto lg:mr-0 rounded-2xl bg-champagne/75 border border-[#C6B7A2] p-4 transition-all duration-300 ease-out hover:border-[#6A2931] hover:shadow-[0_16px_34px_-16px_rgba(83,27,36,0.22)]"
              style={{ animationDelay: "200ms" }}
            >
              <div className="rounded-xl overflow-hidden bg-champagne aspect-[3/4]">
                <img src="/images/portrait.jpg" alt="Kevel Apriansyah Wijaya — Information Systems Student & Full-Stack Web Developer" className="w-full h-full object-cover object-top" />
              </div>
              <div className="mt-3.5 px-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy/70">
                <span>Palembang, ID</span>
                <span>React · Supabase · Vercel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-20 border-t border-taupe/50">
        <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-burgundy">Featured Projects</h2>
            <p className="mt-2.5 max-w-xl text-sm text-burgundy/75 leading-relaxed">Production web applications integrating relational databases, real-time workflows, and clean editorial interfaces.</p>
          </div>

          <Link to="/projects" className="group/all inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy hover:text-maroon transition-colors duration-300 ease-out shrink-0">
            View All Works
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover/all:translate-x-0.5" />
          </Link>
        </RevealOnScroll>

        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeaturedSkeleton />
              <FeaturedSkeleton />
              <FeaturedSkeleton />
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-champagne/55 border border-taupe/70 px-6 py-10 text-center">
              <AlertCircle className="w-7 h-7 mx-auto text-maroon" />
              <p className="mt-3 font-serif text-xl font-semibold text-burgundy">Connect Supabase to Load Projects</p>
              <p className="mt-2 max-w-lg mx-auto text-sm text-burgundy/75">{error}</p>
              <Link to="/projects" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-maroon hover:text-burgundy underline underline-offset-4">
                Open Projects Hub
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-2xl bg-champagne/55 border border-taupe/70 px-6 py-12 text-center">
              <FolderOpen className="w-7 h-7 mx-auto text-maroon/75" />
              <p className="mt-3 font-serif text-xl font-semibold text-burgundy">No Featured Projects Yet</p>
              <p className="mt-2 text-sm text-burgundy/75">
                Add rows to your Supabase <code className="font-mono text-xs bg-cream px-1.5 py-0.5 rounded border border-taupe/60">projects</code> table to showcase them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <RevealOnScroll key={project.id || project.slug} delay={index * 100} className="h-full">
                  <ProjectCard project={project} variant="featured" />
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Core Capabilities & Vibe Coding Workflow */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-20 border-t border-taupe/50">
        <RevealOnScroll>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-burgundy">Core Capabilities</h2>
          <p className="mt-2.5 text-sm text-burgundy/75">End-to-end delivery from business process modeling to cloud deployment.</p>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAPABILITIES.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <RevealOnScroll key={cap.title} delay={index * 100} className="h-full">
                <div className="group h-full rounded-2xl bg-champagne/65 border border-[#C6B7A2] p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#6A2931] hover:bg-champagne/85 hover:shadow-[0_14px_30px_-14px_rgba(83,27,36,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="inline-flex items-center justify-center rounded-xl bg-cream/60 p-2.5 border border-taupe/40 transition-colors duration-300 ease-out group-hover:bg-cream group-hover:border-[#6A2931]/30">
                    <Icon className="w-5 h-5 text-maroon/80 transition-all duration-300 ease-out group-hover:scale-110 group-hover:text-[#6A2931] motion-reduce:transition-none motion-reduce:group-hover:scale-100" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-bold text-burgundy transition-colors duration-300 ease-out group-hover:text-[#6A2931]">{cap.title}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-burgundy/75">{cap.description}</p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Vibe Coding & AI-Augmented Workflow */}
        <RevealOnScroll delay={100}>
          <div className="mt-8 rounded-2xl bg-champagne/45 border border-[#C6B7A2]/85 px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 transition-colors duration-300 ease-out hover:border-[#6A2931]/55">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-burgundy">Vibe Coding &amp; AI-Augmented Workflow</p>
              <p className="mt-1 text-xs text-burgundy/75">Rapidly moving from architectural intent to production UI with modern AI &amp; design tooling.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {WORKFLOW_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <span
                    key={tool.name}
                    className="group/pill inline-flex items-center gap-2 rounded-full bg-cream border border-taupe/75 px-4 py-2 text-xs font-semibold text-burgundy shadow-[0_1px_0_rgba(83,27,36,0.03)] cursor-default transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-[#6A2931] hover:text-[#F3ECE2] hover:border-[#6A2931] hover:shadow-[0_8px_18px_-8px_rgba(106,41,49,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100"
                  >
                    <Icon className="w-3.5 h-3.5 text-maroon transition-colors duration-300 ease-out group-hover/pill:text-[#F3ECE2]" />
                    {tool.name}
                  </span>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-20 lg:pb-24">
        <RevealOnScroll>
          <div className="rounded-2xl bg-champagne/75 border border-[#C6B7A2] px-8 py-10 sm:px-10 sm:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-all duration-300 ease-out hover:border-[#6A2931] hover:shadow-[0_14px_30px_-14px_rgba(83,27,36,0.18)]">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-burgundy">Have a system or web project in mind?</h2>
              <p className="mt-2 text-sm text-burgundy/75">Available for full-stack internships, freelance web builds, and Information Systems consulting.</p>
            </div>

            <Link
              to="/contact"
              className="group/cta inline-flex items-center justify-center gap-2 rounded-lg bg-maroon px-6 py-3.5 text-sm font-semibold text-cream hover:bg-burgundy hover:shadow-[0_10px_24px_-12px_rgba(83,27,36,0.4)] transition-all duration-300 ease-out shrink-0"
            >
              Start a Conversation
              <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover/cta:translate-x-0.5" />
            </Link>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
