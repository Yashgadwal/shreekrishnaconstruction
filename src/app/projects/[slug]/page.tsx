import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import ProjectDetailClient from '@/components/ProjectDetailClient';
import { PROJECTS, getProjectBySlug } from '@/data/projects';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: 'Project Not Found | Shree Krishna Construction',
    };
  }

  return {
    title: `${project.name} | Shree Krishna Construction Ujjain`,
    description: `${project.name} (${project.projectType}) at ${project.location}. ${project.shortDescription}`,
    keywords: [
      project.name,
      project.projectType,
      ...project.availableCategories,
      'Ujjain Real Estate',
      'Shree Krishna Construction',
    ],
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id);

  return (
    <div className="min-h-screen bg-white text-charcoal flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24">
        <ProjectDetailClient project={project} otherProjects={otherProjects} />
      </main>

      <Footer />
      <StickyMobileCTA propertyName={project.name} />
    </div>
  );
}
