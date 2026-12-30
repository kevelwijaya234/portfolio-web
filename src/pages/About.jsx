import { Download } from "lucide-react";
import RevealOnScroll from "../components/RevealOnScroll";

const TIMELINE = [
  {
    period: "2023 — Present",
    title: "B.Sc. in Information Systems — Universitas Indonesia",
    description:
      "Focus on Enterprise Architecture, Database Management Systems, and Human-Computer Interaction. Current GPA: 3.87 / 4.00.",
  },
  {
    period: "2025 — Present",
    title: "Teaching Assistant — Database & Web Engineering",
    description:
      "Mentored 80+ sophomore students on PostgreSQL normalization, SQL query optimization, and RESTful API integration with Supabase.",
  },
  {
    period: "2024 — 2025",
    title: "Head of Web Engineering — Information Systems Student Association",
    description:
      "Led a 6-person student team to rebuild the organization's event registration and membership portal on React and Vercel.",
  },
];

const SKILL_GROUPS = [
  {
    title: "Frontend & UI",
    skills: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
  },
  {
    title: "Backend & Database (Supabase/SQL)",
    skills: [
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "Edge Functions",
      "REST APIs",
    ],
  },
  {
    title: "Tools & Methodology",
    skills: [
      "Vercel CI/CD",
      "Git & GitHub",
      "BPMN 2.0",
      "ERD / UML",
      "Agile Scrum",
    ],
  },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Split Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="editorial-enter max-w-md mx-auto lg:mx-0 rounded-2xl bg-champagne/75 border border-[#C6B7A2] p-4 transition-all duration-300 ease-out hover:border-[#6A2931] hover:shadow-[0_16px_34px_-16px_rgba(83,27,36,0.22)]">
            <div className="rounded-xl overflow-hidden bg-champagne aspect-[3/4]">
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Aulia Pratama"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p
            className="editorial-enter text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon/85"
            style={{ animationDelay: "80ms" }}
          >
            About Me
          </p>
          <h1
            className="editorial-enter mt-4 font-serif text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-burgundy"
            style={{ animationDelay: "160ms" }}
          >
            Systems Thinking Meets Craftsmanship.
          </h1>
          <p
            className="editorial-enter mt-6 text-base leading-relaxed text-burgundy/85 font-medium"
            style={{ animationDelay: "240ms" }}
          >
            I am an Information Systems undergraduate passionate about turning
            complex operational workflows into calm, reliable web software.
          </p>
          <p
            className="editorial-enter mt-4 text-sm sm:text-base leading-relaxed text-burgundy/75"
            style={{ animationDelay: "320ms" }}
          >
            My background combines enterprise systems analysis—data modeling,
            BPMN process design, and stakeholder interviews—with hands-on
            full-stack execution using React, PostgreSQL on Supabase, and
            Vercel. I believe great software respects both the underlying data
            model and the person using it.
          </p>
        </div>
      </section>

      {/* Education & Experience Timeline */}
      <section
        id="experience"
        className="mt-20 pt-16 border-t border-taupe/55 scroll-mt-24"
      >
        <RevealOnScroll>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-burgundy">
            Education &amp; Experience
          </h2>
          <p className="mt-2.5 text-sm text-burgundy/75">
            Academic milestones, laboratory assistantships, and student
            engineering leadership.
          </p>
        </RevealOnScroll>

        <div className="mt-10 relative pl-8 space-y-10 max-w-3xl before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-taupe">
          {TIMELINE.map((item, index) => (
            <RevealOnScroll
              key={item.title}
              delay={index * 100}
              className="relative"
            >
              <span
                className="w-3 h-3 rounded-full bg-maroon ring-4 ring-cream absolute -left-8 top-1.5"
                aria-hidden="true"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon/80">
                {item.period}
              </p>
              <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-bold text-burgundy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-burgundy/75">
                {item.description}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="mt-20 pt-16 border-t border-taupe/55">
        <RevealOnScroll>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-burgundy">
            Technical Skills Matrix
          </h2>
          <p className="mt-2.5 text-sm text-burgundy/75">
            Core technologies and methodologies used across production builds.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, index) => (
            <RevealOnScroll
              key={group.title}
              delay={index * 100}
              className="h-full"
            >
              <div className="group h-full rounded-2xl bg-champagne/65 border border-[#C6B7A2] p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#6A2931] hover:bg-champagne/85 hover:shadow-[0_14px_30px_-14px_rgba(83,27,36,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <h3 className="font-serif text-xl font-bold text-burgundy transition-colors duration-300 ease-out group-hover:text-[#6A2931]">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full bg-cream border border-[#C6B7A2] px-3 py-1 text-xs font-medium text-burgundy/85 cursor-default transition-all duration-300 ease-out hover:bg-[#6A2931] hover:text-[#F3ECE2] hover:border-[#6A2931] hover:scale-105 hover:shadow-[0_6px_14px_-6px_rgba(106,41,49,0.35)] motion-reduce:transition-none motion-reduce:hover:scale-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Curriculum Vitae Banner */}
      <section id="cv" className="mt-16 pb-6 scroll-mt-24">
        <RevealOnScroll>
          <div className="rounded-2xl bg-champagne/75 border border-[#C6B7A2] px-8 py-9 sm:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-all duration-300 ease-out hover:border-[#6A2931] hover:shadow-[0_14px_30px_-14px_rgba(83,27,36,0.18)]">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy">
                Curriculum Vitae
              </h2>
              <p className="mt-2 text-sm text-burgundy/75">
                Download a concise 1-page PDF summary of my academic background,
                technical stack, and deployed systems.
              </p>
            </div>
            <a
              href="/Aulia-Pratama-CV.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-maroon px-6 py-3.5 text-sm font-semibold text-cream hover:bg-burgundy hover:shadow-[0_10px_24px_-12px_rgba(83,27,36,0.4)] transition-all duration-300 ease-out shrink-0"
            >
              <Download className="w-4 h-4" />
              Download Full CV (PDF)
            </a>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
