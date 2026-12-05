'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  PROJECTS,
  PROJECT_FILTER_CATEGORIES,
  ProjectFilterCategory,
} from '@/data/projects';
import { Project, ProjectUnit, UnitCategory } from '@/types/project';
import ProjectUnitCard from '@/components/ProjectUnitCard';
import EnquiryModal, { EnquiryTarget } from '@/components/EnquiryModal';
import { MapPin, ArrowUpRight } from 'lucide-react';

export default function LuxuryProjectShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>('All Projects');
  const [enquiryTarget, setEnquiryTarget] = useState<EnquiryTarget | null>(null);

  const mapFilterToUnitCategory = (
    filter: ProjectFilterCategory
  ): UnitCategory | null => {
    switch (filter) {
      case 'Commercial Shops':
        return 'Commercial Shops';
      case 'Commercial Plots':
        return 'Commercial Plots';
      case 'Residential':
        return 'Residential Properties';
      default:
        return null;
    }
  };

  const filteredProjects = useMemo(() => {
    const unitCat = mapFilterToUnitCategory(activeCategory);
    if (!unitCat) return PROJECTS;
    return PROJECTS.filter((p) => p.availableCategories.includes(unitCat));
  }, [activeCategory]);

  const matchingUnitsByProject = useMemo(() => {
    const unitCat = mapFilterToUnitCategory(activeCategory);
    if (!unitCat) return [];
    return filteredProjects.map((project) => ({
      project,
      units: project.units.filter((u) => u.category === unitCat),
    }));
  }, [activeCategory, filteredProjects]);

  const getInventorySummary = (project: Project) => {
    const shops = project.units.filter((u) => u.category === 'Commercial Shops').length;
    const commPlots = project.units.filter((u) => u.category === 'Commercial Plots').length;
    const resPlots = project.units.filter((u) => u.category === 'Residential Properties').length;
    const parts: string[] = [];
    if (shops > 0) parts.push(`${shops} Commercial Shops`);
    if (commPlots > 0) parts.push(`${commPlots} Commercial Plots`);
    if (resPlots > 0) parts.push(`${resPlots} Residential Plots`);
    return parts.join(' • ');
  };

  const openProjectEnquiry = (project: Project) => {
    setEnquiryTarget({
      projectName: project.name,
      location: project.location,
    });
  };

  const openUnitEnquiry = (projectName: string, unit: ProjectUnit) => {
    setEnquiryTarget({
      projectName,
      unitTitle: unit.title,
      unitType: unit.propertyType,
      dimensions: unit.dimensions,
      location: unit.location,
    });
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[#F7F6F2] border-y border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header + Minimal Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 block mb-2">
              Featured Developments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-medium tracking-tight text-charcoal leading-tight">
              Three Flagship Projects in Ujjain
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_FILTER_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-150 ${
                    isActive
                      ? 'bg-forest-900 text-white'
                      : 'bg-white text-charcoal-muted hover:text-charcoal border border-stone-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Symmetric Architectural 3-Column Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const isBypassPoster = project.id === 'shree-ganesh-super-bazaar';
            return (
              <div
                key={project.id}
                className="group bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-subtle hover:shadow-card transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Clean Edge-to-Edge Project Visual */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-stone-100"
                  >
                    <Image
                      src={project.heroImage}
                      alt={project.heroImageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`group-hover:scale-[1.03] transition-transform duration-500 ${
                        isBypassPoster
                          ? 'object-cover object-[50%_26%]'
                          : 'object-cover object-center'
                      }`}
                    />
                  </Link>

                  {/* Calm Editorial Typography Body */}
                  <div className="p-6 sm:p-7">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-800 block mb-2">
                      {project.projectType}
                    </span>

                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="font-serif text-2xl font-medium text-charcoal group-hover:text-forest-900 transition-colors leading-snug mb-2">
                        {project.name}
                      </h3>
                    </Link>

                    <p className="text-xs text-charcoal-subtle flex items-start gap-1.5 mb-3.5">
                      <MapPin className="w-3.5 h-3.5 text-forest-800 flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{project.location}</span>
                    </p>

                    <p className="text-sm text-charcoal-muted leading-relaxed line-clamp-2 mb-5">
                      {project.shortDescription}
                    </p>

                    <div className="pt-4 border-t border-stone-100 text-xs font-medium text-charcoal">
                      {getInventorySummary(project)}
                    </div>
                  </div>
                </div>

                {/* Clean Dual Actions */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 flex items-center gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-200" />
                  </Link>

                  <button
                    onClick={() => openProjectEnquiry(project)}
                    className="flex-1 inline-flex items-center justify-center py-2.5 px-4 rounded-full text-xs font-semibold text-charcoal bg-white hover:bg-[#F7F6F2] border border-stone-300 transition-colors"
                  >
                    Enquire for Price
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filtered Unit Inventory (shown cleanly when category filter is active) */}
        {activeCategory !== 'All Projects' && (
          <div className="mt-14 pt-12 border-t border-stone-200/80 space-y-10">
            {matchingUnitsByProject.map(({ project, units }) => (
              <div key={project.id} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-charcoal">
                      {project.name} — {units.length} {activeCategory}
                    </h3>
                    <p className="text-xs text-charcoal-subtle">{project.location}</p>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest-900 hover:underline"
                  >
                    <span>Open Full Project Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {units.slice(0, 4).map((unit) => (
                    <ProjectUnitCard
                      key={unit.id}
                      unit={unit}
                      projectName={project.name}
                      onEnquire={(u) => openUnitEnquiry(project.name, u)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <EnquiryModal target={enquiryTarget} onClose={() => setEnquiryTarget(null)} />
    </section>
  );
}
