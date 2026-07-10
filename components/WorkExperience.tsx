"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const WorkExperience = () => {
  const gsapRoot = React.useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = React.useState<number>(-1);
  const projects = [
    {
      title: "AI Spec Importer",
      meta: "SPECBOOKS — 2023",
      desc: "An AI-powered importer that parses industry PDF specs and images into structured product data, now used across 400+ stores.",
      tags: ["AI/ML", "PDF PARSING", "VUE"],
    },
    {
      title: "Marketplace Migration",
      meta: "SPECBOOKS — 2022",
      desc: "Migrated the marketplace\u2019s legacy Angular application to Vue.js, modernizing the core stack, plus a shared component library powering the entire frontend.",
      tags: ["VUE 3", "COMPONENT LIBRARY", "SEO"],
    },
    {
      title: "Auto-Parts Matcher",
      meta: "VELIT TECH — 2026",
      desc: "AI auto-parts matching pipeline using a Gemini-based two-pass scoring system with confidence-triggered web-search fallback.",
      tags: ["GEMINI", "PIPELINES", "TYPESCRIPT"],
    },
    {
      title: "JAMStack Platform",
      meta: "HIVE GROUP — 2021",
      desc: "Adopted JAMStack architecture across client sites, improving performance and deploy speed, with CI/CD pipelines for web and mobile.",
      tags: ["JAMSTACK", "CI/CD", "PERFORMANCE"],
    },
  ];

  const { contextSafe } = useGSAP({ scope: gsapRoot });

  const toggleExperience = contextSafe((id: number) => {
    const isOpen = openIndex === id;

    // collapse the previously open panel, if it's a different one
    if (openIndex !== id) {
      gsap.to(`#details-${openIndex}`, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
    }

    // toggle the clicked panel
    gsap.to(`#details-${id}`, {
      height: isOpen ? 0 : "auto",
      opacity: isOpen ? 0 : 1,
      duration: 0.35,
      ease: "power2.inOut",
    });

    setOpenIndex(isOpen ? -1 : id);
  });

  return (
    <section
      id="work"
      className="border-b border-ink/10 dark:border-paper-dark/15 px-5 sm:px-12 py-14 sm:py-24"
    >
      <h2 className="font-mono text-[13px] tracking-[.14em] text-ink-soft dark:text-soft-dark mb-7 sm:mb-12">
        SELECTED WORK (04)
      </h2>
      <div
        id="projects"
        ref={gsapRoot}
        className="flex flex-col border-b border-ink/10 dark:border-paper-dark/15"
      >
        {projects.map((project, index) => (
          <div
            data-idx={index}
            key={index}
            className="group border-t border-ink/10 dark:border-paper-dark/15 cursor-pointer px-2 py-7 transition-[padding] duration-200 hover:pl-5"
            onClick={() => toggleExperience(index)}
          >
            <div className="grid grid-cols-[clamp(32px,7vw,64px)_1fr] gap-3 sm:gap-6 items-baseline">
              <span className="font-mono text-[13px] text-ink-soft dark:text-soft-dark">
                {index + 1}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <span className="text-[clamp(22px,5vw,40px)] font-medium tracking-[-.02em]">
                  {project.title}
                </span>
                <span className="font-mono text-[10.5px] sm:text-xs tracking-wider text-ink-soft dark:text-soft-dark">
                  {project.meta}
                </span>
              </div>
            </div>
            <div
              id={`details-${index}`}
              className="h-0 opacity-0 overflow-hidden max-w-[640px] sm:ml-[88px]"
            >
              <div className="pt-5 pb-2">
                <p className="text-base leading-relaxed text-ink-mid dark:text-mid-dark [text-wrap:pretty]">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] tracking-wide px-2.5 py-1.5 rounded-full border border-ink/10 dark:border-paper-dark/15 text-ink-soft dark:text-soft-dark"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

WorkExperience.DisplayName = "WorkExperience";

export default WorkExperience;
