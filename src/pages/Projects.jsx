import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, FolderOpen, RefreshCw, Search } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import RevealOnScroll from "../components/RevealOnScroll";
import { getProjects, normalizeTechStack } from "../services/api";

const CATEGORIES = [
  "All",
  "Web Apps",
  "Fullstack",
  "Information Systems",
  "UI/UX",
];

function ProjectBrowserSkeleton() {
  return (
    <div className="rounded-2xl bg-champagne/55 border border-taupe/60 p-5 animate-pulse">
      <div className="rounded-xl border border-taupe/50 bg-cream overflow-hidden mb-5">
        <div className="h-9 bg-champagne/40 border-b border-taupe/40" />
        <div className="aspect-[16/10] bg-taupe/25" />
      </div>
      <div className="space-y-3">
        <div className="h-6 w-2/3 rounded bg-taupe/40" />
        <div className="h-3.5 w-full rounded bg-taupe/30" />
        <div className="h-3.5 w-5/6 rounded bg-taupe/30" />
        <div className="flex gap-2 pt-2">
          <div className="h-6 w-16 rounded-full bg-cream" />
          <div className="h-6 w-20 rounded-full bg-cream" />
          <div className="h-6 w-14 rounded-full bg-cream" />
        </div>
        <div className="pt-4 border-t border-taupe/50 flex gap-3">
          <div className="h-9 w-36 rounded-lg bg-taupe/45" />
          <div className="h-9 w-32 rounded-lg bg-cream" />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [reloadTick, setReloadTick] = useState(0);

  const retryFetch = useCallback(() => {
    setLoading(true);
    setError("");
    setReloadTick((tick) => tick + 1);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const data = await getProjects();
        if (active) {
          setProjects(data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load projects from Supabase.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProjects();
    return () => {
      active = false;
    };
  }, [reloadTick]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const categoryValue = String(project.category || "").toLowerCase();
      const matchesCategory =
        selectedCategory === "All" ||
        categoryValue.includes(selectedCategory.toLowerCase()) ||
        (selectedCategory === "Web Apps" && categoryValue.includes("web")) ||
        (selectedCategory === "Fullstack" &&
          categoryValue.includes("full")) ||
        (selectedCategory === "Information Systems" &&
          (categoryValue.includes("information") ||
            categoryValue.includes("system") ||
            categoryValue.includes("erp"))) ||
        (selectedCategory === "UI/UX" &&
          (categoryValue.includes("ui") || categoryValue.includes("ux")));

      if (!matchesCategory) return false;
      if (!query) return true;

      const techStack = normalizeTechStack(project.tech_stack || project.tags)
        .join(" ")
        .toLowerCase();
      const haystack = [
        project.title,
        project.summary,
        project.short_description,
        project.description,
        project.category,
        techStack,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [projects, selectedCategory, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== "All" || searchQuery.trim().length > 0;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 lg:py-20">
      {/* Header */}
      <header className="max-w-2xl">
        <p className="editorial-enter text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon/85">
          Integration Hub
        </p>
        <h1
          className="editorial-enter mt-4 font-serif text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-burgundy"
          style={{ animationDelay: "100ms" }}
        >
          Selected Works &amp; Web Ecosystem
        </h1>
        <p
          className="editorial-enter mt-4 text-sm sm:text-base leading-relaxed text-burgundy/75"
          style={{ animationDelay: "200ms" }}
        >
          Every project below is a live, deployed web application hosted on
          Vercel and backed by Supabase. Explore the live systems or inspect the
          architectural case studies.
        </p>
      </header>

      {/* Filter & Search Bar */}
      <div
        className="editorial-enter mt-10 pb-8 border-b border-taupe/55 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
        style={{ animationDelay: "300ms" }}
      >
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={[
                  "rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "bg-burgundy text-cream"
                    : "bg-cream border border-taupe text-burgundy hover:bg-champagne/70",
                ].join(" ")}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-burgundy/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search projects or tech stack"
            className="w-full rounded-lg border border-taupe bg-cream/90 pl-10 pr-4 py-2.5 text-sm text-burgundy placeholder:text-burgundy/45 focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon"
          />
        </div>
      </div>

      {/* Content Grid / States */}
      <section className="mt-10" aria-live="polite">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectBrowserSkeleton />
            <ProjectBrowserSkeleton />
            <ProjectBrowserSkeleton />
            <ProjectBrowserSkeleton />
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-champagne/60 border border-taupe/70 px-8 py-14 text-center max-w-2xl mx-auto">
            <AlertCircle className="w-8 h-8 mx-auto text-maroon" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-burgundy">
              Unable to Load Projects
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-burgundy/75">
              {error}
            </p>
            <button
              type="button"
              onClick={retryFetch}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-maroon px-5 py-2.5 text-xs font-semibold text-cream hover:bg-burgundy transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try Again
            </button>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl bg-champagne/60 border border-taupe/70 px-8 py-16 text-center max-w-2xl mx-auto">
            <FolderOpen className="w-8 h-8 mx-auto text-maroon/80" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-burgundy">
              No Projects Published Yet
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-burgundy/75">
              Your portfolio is connected and ready. Add entries to the{" "}
              <code className="font-mono text-xs bg-cream px-1.5 py-0.5 rounded border border-taupe/60">
                projects
              </code>{" "}
              table in Supabase to display your live works here.
            </p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-2xl bg-champagne/55 border border-taupe/70 px-8 py-14 text-center max-w-xl mx-auto">
            <Search className="w-7 h-7 mx-auto text-maroon/75" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-burgundy">
              No Matching Projects
            </h2>
            <p className="mt-2 text-sm text-burgundy/75">
              No projects matched your current search or category selection.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-taupe bg-cream px-5 py-2.5 text-xs font-semibold text-burgundy hover:bg-champagne transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <RevealOnScroll
                key={project.id || project.slug}
                delay={(index % 2) * 120}
                className="h-full"
              >
                <ProjectCard project={project} variant="browser" />
              </RevealOnScroll>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
