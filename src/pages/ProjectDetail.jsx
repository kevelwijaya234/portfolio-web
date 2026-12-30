import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FolderOpen,
  Layers,
} from "lucide-react";
import {
  getProjectBySlug,
  getProjects,
  getSafeExternalUrl,
  normalizeTechStack,
} from "../services/api";

function GitHubGlyph({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function normalizeFeatures(rawFeatures) {
  if (!Array.isArray(rawFeatures)) return [];
  return rawFeatures
    .map((item) => {
      if (typeof item === "string") {
        const [title, ...rest] = item.split(":");
        return {
          title: title.trim(),
          description: rest.join(":").trim(),
        };
      }
      if (item && typeof item === "object") {
        return {
          title: item.title || item.name || "Key Feature",
          description: item.description || item.detail || "",
        };
      }
      return null;
    })
    .filter(Boolean);
}

function normalizeGallery(rawGallery) {
  if (!Array.isArray(rawGallery)) return [];
  return rawGallery
    .map((item, idx) => {
      if (typeof item === "string") {
        return {
          url: item,
          caption: `Interface preview ${idx + 1}`,
        };
      }
      if (item && typeof item === "object" && (item.url || item.image_url)) {
        return {
          url: item.url || item.image_url,
          caption: item.caption || item.alt || `Interface preview ${idx + 1}`,
        };
      }
      return null;
    })
    .filter(Boolean);
}

function DetailSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-14 animate-pulse">
      <div className="h-4 w-32 rounded bg-taupe/40" />
      <div className="mt-6 h-12 w-3/4 rounded bg-taupe/45" />
      <div className="mt-4 h-5 w-1/2 rounded bg-taupe/30" />
      <div className="mt-6 flex gap-3">
        <div className="h-11 w-40 rounded-lg bg-taupe/45" />
        <div className="h-11 w-52 rounded-lg bg-champagne" />
      </div>
      <div className="mt-10 rounded-2xl bg-champagne/65 border border-taupe/60 p-4">
        <div className="aspect-[16/9] rounded-xl bg-taupe/30" />
      </div>
      <div className="mt-8 h-24 rounded-xl bg-champagne/55 border border-taupe/60" />
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [nextProject, setNextProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDetail() {
      try {
        setLoading(true);
        setError("");
        const data = await getProjectBySlug(slug);
        if (!active) return;

        setProject(data);

        if (data) {
          try {
            const allProjects = await getProjects();
            if (!active) return;
            const currentIndex = allProjects.findIndex(
              (item) => item.slug === data.slug
            );
            if (allProjects.length > 1 && currentIndex !== -1) {
              setNextProject(
                allProjects[(currentIndex + 1) % allProjects.length]
              );
            } else {
              setNextProject(null);
            }
          } catch {
            // Next project suggestion is non-critical
            setNextProject(null);
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load project details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDetail();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <DetailSkeleton />;
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="rounded-2xl bg-champagne/65 border border-taupe/70 p-10">
          <AlertCircle className="w-8 h-8 mx-auto text-maroon" />
          <h1 className="mt-4 font-serif text-3xl font-bold text-burgundy">
            Could Not Load Case Study
          </h1>
          <p className="mt-3 text-sm text-burgundy/75 leading-relaxed">
            {error}
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 text-xs font-semibold text-cream hover:bg-burgundy transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="rounded-2xl bg-champagne/65 border border-taupe/70 p-12">
          <FolderOpen className="w-8 h-8 mx-auto text-maroon/80" />
          <h1 className="mt-4 font-serif text-3xl font-bold text-burgundy">
            Project Not Found
          </h1>
          <p className="mt-3 text-sm text-burgundy/75">
            We couldn&apos;t find a case study matching{" "}
            <code className="font-mono text-xs bg-cream px-1.5 py-0.5 rounded border border-taupe/60">
              {slug}
            </code>
            .
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 text-xs font-semibold text-cream hover:bg-burgundy transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const title = project.title || "Untitled Project";
  const summary =
    project.summary || project.short_description || project.description || "";
  const imageUrl =
    project.image_url || project.cover_image || project.thumbnail_url || "";
  const liveUrl = getSafeExternalUrl(project.live_url || project.demo_url || "");
  const githubUrl = getSafeExternalUrl(
    project.github_url || project.repo_url || ""
  );
  const role = project.role || "Full-Stack Developer";
  const timeline = project.timeline || "Production Release";
  const status = project.status || "Live Production";
  const techStack = normalizeTechStack(project.tech_stack || project.tags);
  const problem =
    project.problem ||
    project.background ||
    project.challenge ||
    "Built to replace fragmented manual workflows with a reliable, role-based web system backed by normalized PostgreSQL data modeling.";
  const solution =
    project.solution ||
    project.architecture ||
    project.description ||
    "Engineered a modular React frontend communicating with Supabase PostgreSQL, Row-Level Security policies, and automated Vercel deployments.";
  const features = normalizeFeatures(project.key_features || project.features);
  const gallery = normalizeGallery(project.gallery || project.screenshots);

  return (
    <article className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
      {/* Back Link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon hover:text-burgundy transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Projects
      </Link>

      {/* Hero Header */}
      <header className="mt-6 max-w-3xl">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-burgundy">
          {title}
        </h1>
        {summary && (
          <p className="mt-4 text-base leading-relaxed text-burgundy/75">
            {summary}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-3 text-xs font-semibold text-cream hover:bg-burgundy transition-colors"
            >
              Launch Live Site
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-taupe bg-cream/80 px-5 py-3 text-xs font-semibold text-burgundy hover:bg-champagne transition-colors"
            >
              <GitHubGlyph className="w-4 h-4" />
              View Source Code on GitHub
            </a>
          )}
        </div>
      </header>

      {/* Main Cover Frame */}
      <div className="mt-10 rounded-2xl bg-champagne/70 border border-taupe/70 p-3 sm:p-4">
        <div className="rounded-xl overflow-hidden bg-cream aspect-[16/9]">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${title} main showcase`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream via-champagne/60 to-taupe/40 text-burgundy/65">
              <Layers className="w-10 h-10 mb-3 text-maroon/60" />
              <span className="font-serif text-xl font-medium">{title}</span>
            </div>
          )}
        </div>
      </div>

      {/* Metadata Strip */}
      <div className="mt-8 rounded-xl bg-champagne/55 border border-taupe/70 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/60">
            Role
          </p>
          <p className="mt-1.5 text-sm font-semibold text-burgundy">{role}</p>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/60">
            Timeline
          </p>
          <p className="mt-1.5 text-sm font-semibold text-burgundy">
            {timeline}
          </p>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/60">
            Tech Stack
          </p>
          <p className="mt-1.5 text-sm font-semibold text-burgundy">
            {techStack.length > 0 ? techStack.join(", ") : "React, Supabase"}
          </p>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/60">
            System Status
          </p>
          <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            {status}
          </p>
        </div>
      </div>

      {/* Editorial Narrative Sections */}
      <div className="mt-14 divide-y divide-taupe/60 border-t border-b border-taupe/60">
        {/* 01. Background & Problem */}
        <section className="py-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl font-bold text-burgundy">
              01. Background &amp; Problem
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-sm sm:text-base leading-relaxed text-burgundy/80 whitespace-pre-line">
              {problem}
            </p>
          </div>
        </section>

        {/* 02. System Architecture & Solution */}
        <section className="py-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl font-bold text-burgundy">
              02. System Architecture &amp; Solution
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-sm sm:text-base leading-relaxed text-burgundy/80 whitespace-pre-line">
              {solution}
            </p>
          </div>
        </section>

        {/* 03. Key Features */}
        {features.length > 0 && (
          <section className="py-12 grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4">
              <h2 className="font-serif text-2xl font-bold text-burgundy">
                03. Key Features
              </h2>
            </div>
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl bg-champagne/65 border border-taupe/70 p-5"
                >
                  <h3 className="font-serif text-lg font-bold text-burgundy">
                    {feature.title}
                  </h3>
                  {feature.description && (
                    <p className="mt-2 text-xs leading-relaxed text-burgundy/75">
                      {feature.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Interface Gallery */}
      {gallery.length > 0 && (
        <section className="mt-14">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy">
            Interface Gallery
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {gallery.map((item) => (
              <figure
                key={item.url}
                className="rounded-2xl bg-champagne/60 border border-taupe/70 p-4"
              >
                <div className="rounded-xl overflow-hidden bg-cream aspect-[16/10]">
                  <img
                    src={item.url}
                    alt={item.caption}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 px-1 text-xs text-burgundy/70">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Next Project Banner */}
      {nextProject && (
        <section className="mt-16">
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between gap-6 rounded-2xl bg-champagne/75 border border-taupe/70 px-8 py-7 transition-colors hover:bg-champagne hover:border-maroon/45"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/65">
                Next Project
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-burgundy group-hover:text-maroon transition-colors">
                {nextProject.title}
              </h3>
              {(nextProject.summary || nextProject.short_description) && (
                <p className="mt-1 text-xs sm:text-sm text-burgundy/75 line-clamp-1">
                  {nextProject.summary || nextProject.short_description}
                </p>
              )}
            </div>
            <ArrowRight className="w-6 h-6 text-maroon shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </section>
      )}
    </article>
  );
}
