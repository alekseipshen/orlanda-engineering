"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";
import { projects, type ProjectCategory } from "@/lib/projects";

type Filter = "all" | ProjectCategory;

const filterKeys: Record<Filter, string> = {
  all: "filterAll",
  ventilated: "filterVentilated",
  steel: "filterSteel",
  aluminum: "filterAluminum",
  railings: "filterRailings",
};

export default function ProjectsPage() {
  const t = useTranslations("projects");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("sectionLabel")}</SectionLabel>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {t("title")}
            </h1>
            <p className="text-lg text-text-secondary max-w-3xl">
              {t("subtitle")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8 sticky top-16 lg:top-20 z-30 bg-navy/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 py-4">
            {(Object.keys(filterKeys) as Filter[]).map((key) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  filter === key
                    ? "bg-accent-blue text-white"
                    : "text-text-muted hover:text-white hover:bg-white/5 border border-white/10"
                }`}
              >
                {t(filterKeys[key])}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <AnimatedSection key={project.name} delay={(i % 6) * 0.05}>
                <div className="group bg-navy-light border border-white/5 rounded-xl overflow-hidden hover:border-accent-blue/30 transition-all">
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={400}
                      height={300}
                      className="object-cover w-full h-56 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 px-2 py-1 bg-navy/80 backdrop-blur-sm rounded text-xs text-text-muted">
                      {project.year}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {project.name}
                    </h3>
                    <p className="text-sm text-text-muted">
                      {project.location}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
