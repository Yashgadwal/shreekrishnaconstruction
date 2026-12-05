'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PROJECTS,
  PROJECT_FILTER_CATEGORIES,
  ProjectFilterCategory,
} from '@/data/projects';
import { ProjectUnit, UnitCategory } from '@/types/project';
import ProjectCard from '@/components/ProjectCard';
import ProjectUnitCard from '@/components/ProjectUnitCard';
import EnquiryModal, { EnquiryTarget } from '@/components/EnquiryModal';
import {
  Building2,
  Store,
  Layers,
  Home,
  ArrowUpRight,
} from 'lucide-react';

interface ProjectsExplorerProps {
  showAllUnitsWhenFiltered?: boolean;
}

export default function ProjectsExplorer({
  showAllUnitsWhenFiltered = true,
}: ProjectsExplorerProps) {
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

  const getTabIcon = (cat: ProjectFilterCategory) => {
    switch (cat) {
      case 'All Projects':
        return <Building2 className="w-3.5 h-3.5" />;
      case 'Commercial Shops':
        return <Store className="w-3.5 h-3.5" />;
      case 'Commercial Plots':
        return <Layers className="w-3.5 h-3.5" />;
      case 'Residential':
        return <Home className="w-3.5 h-3.5" />;
    }
  };

  const handleEnquire = (projectName: string, unit: ProjectUnit) => {
    setEnquiryTarget({
      projectName,
      unitTitle: unit.title,
      unitType: unit.propertyType,
      dimensions: unit.dimensions,
      location: unit.location,
    });
  };

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          {PROJECT_FILTER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'bg-forest-900 text-white'
                    : 'bg-[#F7F6F2] text-charcoal-muted hover:text-charcoal border border-stone-200'
                }`}
              >
                {getTabIcon(cat)}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-charcoal-subtle">
          Showing <strong className="text-forest-900">{filteredProjects.length}</strong> of{' '}
          {PROJECTS.length} projects
        </span>
      </div>

      {/* Matching Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* When filtered by a specific unit category, also let visitors browse matching units directly */}
      {showAllUnitsWhenFiltered && activeCategory !== 'All Projects' && (
        <div className="mt-16 pt-12 border-t border-gray-200 space-y-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-forest-800 bg-forest-50 border border-forest-100 px-3 py-1 rounded-full">
              Filtered Property Units
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-charcoal mt-3">
              {activeCategory} Across Our Projects
            </h3>
          </div>

          {matchingUnitsByProject.map(({ project, units }) => (
            <div key={project.id} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div>
                  <h4 className="text-lg font-bold text-charcoal">
                    {project.name} — {units.length} {activeCategory}
                  </h4>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {units.slice(0, 8).map((unit) => (
                  <ProjectUnitCard
                    key={unit.id}
                    unit={unit}
                    projectName={project.name}
                    onEnquire={(u) => handleEnquire(project.name, u)}
                  />
                ))}
              </div>

              {units.length > 8 && (
                <div className="pt-2">
                  <Link
                    href={`/projects/${project.slug}#${units[0].category
                      .toLowerCase()
                      .replace(/\s+/g, '-')}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-forest-900 bg-forest-50 hover:bg-forest-100 border border-forest-200 transition-colors"
                  >
                    <span>
                      View All {units.length} {activeCategory} in {project.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <EnquiryModal target={enquiryTarget} onClose={() => setEnquiryTarget(null)} />
    </div>
  );
}
