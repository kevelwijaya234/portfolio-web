import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import {
  getDomainLabel,
  getSafeExternalUrl,
  normalizeTechStack,
} from "../services/api";

function ProjectPreviewFallback({ title }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream via-champagne/60 to-taupe/40 text-burgundy/60 p-6 text-center">
      <Layers className="w-8 h-8 mb-2 text-maroon/60" />
      <span className="font-serif text-base font-medium text-burgundy/80">
        {title}
      </span>
    </div>
  );
}

export default function ProjectCard({ project, variant = "featured" }) {
  const title = project.title || "Untitled Project";
  const slug = project.slug || project.id;
  const summary =
    project.summary || project.short_description || project.description || "";
  const imageUrl =
    project.image_url || project.thumbnail_url || project.cover_image || "";
  const liveUrl = getSafeExternalUrl(project.live_url || project.demo_url || "");
  const techStack = normalizeTechStack(project.tech_stack || project.tags);
  const status = project.status || "Live";
  const domainLabel = getDomainLabel(liveUrl, slug);

  if (variant === "browser") {
    return (
      <article className="group flex flex-col h-full rounded-2xl bg-champagne/65 border border-[#C6B7A2] p-4 sm:p-5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#6A2931] hover:bg-champagne/85 hover:shadow-[0_14px_30px_-14px_rgba(83,27,36,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        {/* Browser Frame Mockup */}
        <div className="rounded-xl border border-taupe/70 bg-cream overflow-hidden mb-5">
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-taupe/50 bg-champagne/40">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-taupe/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-taupe/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-taupe/40" />
            </div>

            <span className="text-[11px] font-medium text-burgundy/65 truncate px-3 max-w-[60%]">
              {domainLabel}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream border border-emerald-700/25 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              {status}
            </span>
          </div>

          <Link
            to={`/projects/${slug}`}
            className="block aspect-[16/10] overflow-hidden bg-cream"
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={`${title} preview`}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                loading="lazy"
              />
            ) : (
              <ProjectPreviewFallback title={title} />
            )}
          </Link>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 px-1">
          <Link to={`/projects/${slug}`}>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-burgundy group-hover:text-maroon transition-colors duration-300 ease-out">
              {title}
            </h2>
          </Link>

          <p className="mt-2.5 text-sm leading-relaxed text-burgundy/75 line-clamp-3">
            {summary}
          </p>

          {techStack.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-full bg-cream border border-taupe/65 px-3 py-1 text-[11px] font-medium text-burgundy/85 transition-colors duration-300 ease-out group-hover:border-taupe"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto pt-5">
            <div className="border-t border-taupe/60 pt-4 flex flex-wrap items-center gap-3">
              {liveUrl ? (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-maroon px-4 py-2.5 text-xs font-semibold text-cream hover:bg-burgundy transition-all duration-300 ease-out"
                >
                  Visit Live Website
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              ) : (
                <Link
                  to={`/projects/${slug}`}
                  className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-maroon px-4 py-2.5 text-xs font-semibold text-cream hover:bg-burgundy transition-all duration-300 ease-out"
                >
                  Inspect Project
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5" />
                </Link>
              )}

              <Link
                to={`/projects/${slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-taupe bg-cream/70 px-4 py-2.5 text-xs font-semibold text-burgundy hover:bg-cream hover:border-[#6A2931] transition-colors duration-300 ease-out"
              >
                Read Case Study
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Default: compact featured variant (Home page)
  return (
    <article className="group flex flex-col h-full rounded-2xl bg-champagne/65 border border-[#C6B7A2] p-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#6A2931] hover:bg-champagne/85 hover:shadow-[0_14px_30px_-14px_rgba(83,27,36,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Link
        to={`/projects/${slug}`}
        className="block rounded-xl overflow-hidden border border-taupe/50 bg-cream aspect-[16/10]"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${title} preview`}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            loading="lazy"
          />
        ) : (
          <ProjectPreviewFallback title={title} />
        )}
      </Link>

      <div className="flex flex-col flex-1 pt-4 px-0.5">
        <Link to={`/projects/${slug}`}>
          <h3 className="font-serif text-xl font-bold tracking-tight text-burgundy group-hover:text-maroon transition-colors duration-300 ease-out">
            {title}
          </h3>
        </Link>

        <p className="mt-2 text-xs leading-relaxed text-burgundy/75 line-clamp-3">
          {summary}
        </p>

        {techStack.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-full bg-cream border border-taupe/60 px-2.5 py-0.5 text-[11px] font-medium text-burgundy/85 transition-colors duration-300 ease-out group-hover:border-taupe"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="border-t border-taupe/60 pt-3.5 flex items-center justify-between text-xs font-semibold">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/demo inline-flex items-center gap-1 text-burgundy/85 hover:text-maroon transition-colors duration-300 ease-out"
              >
                Live Demo
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
              </a>
            ) : (
              <span className="text-burgundy/50">Case Study</span>
            )}

            <Link
              to={`/projects/${slug}`}
              className="group/link inline-flex items-center gap-1 text-burgundy hover:text-maroon transition-colors duration-300 ease-out"
            >
              Case Study
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
