"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import DeviceMockup3D from "./DeviceMockup3D";

export default function ProjectShowcase({
  onSelectProject,
}: {
  onSelectProject: (p: Project) => void;
}) {
  return (
    <div className="space-y-8">
      {PROJECTS.map((project, idx) => {
        const isReversed = idx % 2 === 1;

        return (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group rounded-3xl border border-black/[0.07] bg-white p-5 sm:p-8 shadow-[0_14px_40px_rgba(15,23,42,0.05)] hover:shadow-[0_24px_60px_rgba(15,23,42,0.10)] hover:border-orange-300/80 transition-all duration-300 cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* 3D Laptop + Mobile Device Mockup */}
              <div
                className={`lg:col-span-6 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <DeviceMockup3D id={project.id} />
              </div>

              {/* Project Explanation Side */}
              <div
                className={`lg:col-span-6 space-y-4 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E6] px-3 py-1 font-mono text-[11px] font-bold text-orange-600">
                    0{idx + 1} // {project.category}
                  </span>

                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-[#0F172A] hover:text-white transition-colors"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0F172A] transition-colors"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] group-hover:text-orange-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-semibold text-orange-600 mt-0.5">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-sm text-neutral-600 leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700">
                  {project.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-black/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#FAF7F2] px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] group-hover:text-orange-600 transition-colors">
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5 text-orange-500" />
                  </span>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
