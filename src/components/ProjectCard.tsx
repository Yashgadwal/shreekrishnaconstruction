'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types/project';
import { MapPin, ArrowUpRight, Phone, MessageCircle } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const shopCount = project.units.filter((u) => u.category === 'Commercial Shops').length;
  const commercialPlotCount = project.units.filter((u) => u.category === 'Commercial Plots').length;
  const residentialCount = project.units.filter((u) => u.category === 'Residential Properties').length;

  const isBypassPoster = project.id === 'shree-ganesh-super-bazaar';

  const parts: string[] = [];
  if (shopCount > 0) parts.push(`${shopCount} Commercial Shops`);
  if (commercialPlotCount > 0) parts.push(`${commercialPlotCount} Commercial Plots`);
  if (residentialCount > 0) parts.push(`${residentialCount} Residential Plots`);

  const whatsappUrl = `https://wa.me/919575131552?text=${encodeURIComponent(
    `Hello Shree Krishna Construction, I would like to know more about ${project.name} (${project.location}).`
  )}`;

  return (
    <div className="group bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-subtle hover:shadow-card transition-all duration-300 flex flex-col justify-between h-full">
      <div>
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
            {parts.join(' • ')}
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 flex items-center gap-2.5">
        <Link
          href={`/projects/${project.slug}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-200" />
        </Link>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center p-2.5 rounded-full text-forest-900 hover:bg-[#F7F6F2] border border-stone-200 transition-colors"
          title={`WhatsApp inquiry for ${project.name}`}
          aria-label={`WhatsApp inquiry for ${project.name}`}
        >
          <MessageCircle className="w-4 h-4 text-forest-800" />
        </a>

        <a
          href="tel:9575131552"
          className="inline-flex items-center justify-center p-2.5 rounded-full text-charcoal hover:bg-[#F7F6F2] border border-stone-200 transition-colors"
          title="Call 9575131552"
          aria-label="Call 9575131552"
        >
          <Phone className="w-4 h-4 text-forest-800" />
        </a>
      </div>
    </div>
  );
}
