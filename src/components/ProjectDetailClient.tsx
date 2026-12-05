'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Project, ProjectUnit, UnitCategory } from '@/types/project';
import ProjectGallery from '@/components/ProjectGallery';
import ProjectUnitCard from '@/components/ProjectUnitCard';
import EnquiryModal, { EnquiryTarget } from '@/components/EnquiryModal';
import {
  ChevronRight,
  MapPin,
  Building2,
  Navigation,
  Layers,
  Route,
  Car,
  Ruler,
  Maximize2,
  ShieldCheck,
  Store,
  Home,
  Trees,
  Phone,
  MessageCircle,
  FileText,
  Download,
  Landmark,
  Info,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface ProjectDetailClientProps {
  project: Project;
  otherProjects: Project[];
}

export default function ProjectDetailClient({
  project,
  otherProjects,
}: ProjectDetailClientProps) {
  const [enquiryTarget, setEnquiryTarget] = useState<EnquiryTarget | null>(null);
  const [residentialRowFilter, setResidentialRowFilter] = useState<
    'all' | 'south' | 'north' | 'corner'
  >('all');

  // Inline sidebar quick callback state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    `Hello, I am interested in ${project.name}. Please share pricing, availability, and site visit details.`
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const getHighlightIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-4 h-4 text-forest-700" />;
      case 'Navigation':
        return <Navigation className="w-4 h-4 text-forest-700" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-forest-700" />;
      case 'Route':
        return <Route className="w-4 h-4 text-forest-700" />;
      case 'Car':
        return <Car className="w-4 h-4 text-forest-700" />;
      case 'Ruler':
        return <Ruler className="w-4 h-4 text-forest-700" />;
      case 'Maximize2':
        return <Maximize2 className="w-4 h-4 text-forest-700" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4 text-forest-700" />;
      case 'Store':
        return <Store className="w-4 h-4 text-forest-700" />;
      case 'Home':
        return <Home className="w-4 h-4 text-forest-700" />;
      case 'Trees':
        return <Trees className="w-4 h-4 text-forest-700" />;
      default:
        return <Building2 className="w-4 h-4 text-forest-700" />;
    }
  };

  const getCategoryIcon = (cat: UnitCategory) => {
    switch (cat) {
      case 'Commercial Shops':
        return <Store className="w-5 h-5 text-forest-800" />;
      case 'Commercial Plots':
        return <Layers className="w-5 h-5 text-forest-800" />;
      case 'Residential Properties':
        return <Home className="w-5 h-5 text-forest-800" />;
    }
  };

  const unitsByCategory = useMemo(() => {
    const grouped: Record<UnitCategory, ProjectUnit[]> = {
      'Commercial Shops': [],
      'Commercial Plots': [],
      'Residential Properties': [],
    };
    project.units.forEach((u) => {
      grouped[u.category].push(u);
    });
    return grouped;
  }, [project.units]);

  const filteredResidentialUnits = useMemo(() => {
    const resUnits = unitsByCategory['Residential Properties'];
    if (project.id !== 'shree-krishna-empire' || residentialRowFilter === 'all') {
      return resUnits;
    }
    return resUnits.filter((u) => {
      const match = u.title.match(/P(\d+)/);
      const num = match ? Number(match[1]) : 0;
      if (residentialRowFilter === 'south') return num >= 1 && num <= 13;
      if (residentialRowFilter === 'north') return num >= 14 && num <= 24;
      if (residentialRowFilter === 'corner') return num >= 25;
      return true;
    });
  }, [unitsByCategory, project.id, residentialRowFilter]);

  const handleUnitEnquire = (unit: ProjectUnit) => {
    setEnquiryTarget({
      projectName: project.name,
      unitTitle: unit.title,
      unitType: unit.propertyType,
      dimensions: unit.dimensions,
      location: unit.location,
    });
  };

  const handleProjectEnquire = () => {
    setEnquiryTarget({
      projectName: project.name,
      location: project.location,
    });
  };

  const whatsappProjectUrl = `https://wa.me/919575131552?text=${encodeURIComponent(
    `Hello Shree Krishna Construction, I am interested in ${project.name} (${project.location}). Please share pricing and available units.`
  )}`;

  const handleSidebarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^\d{10}$/.test(cleanPhone)) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone: cleanPhone,
          propertyName: project.name,
          propertySlug: project.slug,
          message,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus('success');
        setFullName('');
        setPhone('');
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.error || 'Failed to submit enquiry.');
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please call 9575131552.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-20">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F7F6F2] border-b border-stone-200/80 py-3.5 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <nav className="flex items-center gap-2 text-xs text-charcoal-subtle overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-forest-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
            <Link href="/projects" className="hover:text-forest-900 transition-colors">
              Projects
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
            <span className="text-charcoal font-semibold truncate">{project.name}</span>
          </nav>

          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-forest-900 font-semibold">
              {project.projectType}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Project Title & Primary CTA Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {project.availableCategories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#F7F6F2] border border-stone-200 text-forest-900"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-tight">
              {project.name}
            </h1>

            <div className="flex items-start gap-2 text-sm text-charcoal-muted">
              <MapPin className="w-4 h-4 text-forest-800 flex-shrink-0 mt-0.5" />
              <span>{project.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <button
              onClick={handleProjectEnquire}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4 text-emerald-200" />
              <span>Enquire for Price</span>
            </button>

            <a
              href={whatsappProjectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-charcoal bg-[#F7F6F2] hover:bg-stone-200/70 border border-stone-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-forest-800" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Interactive Gallery + Videos (if available) */}
        <ProjectGallery
          images={project.images}
          videos={project.videos}
          projectName={project.name}
        />

        {/* Main 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left 2 Columns: Overview, Highlights, Documents, Landmarks */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Overview */}
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-subtle">
              <h2 className="text-lg font-bold text-charcoal mb-4">Project Overview</h2>
              <div className="space-y-4 text-sm sm:text-base text-charcoal-muted leading-relaxed">
                {project.overview.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Key Project Highlights */}
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-subtle">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                <h2 className="text-lg font-bold text-charcoal flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-forest-900" />
                  <span>Key Project Highlights</span>
                </h2>
                <span className="text-xs text-charcoal-subtle">
                  As per project layout drawings
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.highlights.map((h, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 bg-surface-muted/70"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-xs">
                      {getHighlightIcon(h.iconName)}
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle block">
                        {h.label}
                      </span>
                      <span className="text-sm font-bold text-charcoal mt-0.5 block">
                        {h.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Layout Documents / Brochures (if uploaded) */}
            {project.documents && project.documents.length > 0 && (
              <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-subtle">
                <h2 className="text-lg font-bold text-charcoal flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-forest-900" />
                  <span>Master Plan & Concept PDFs</span>
                </h2>
                <div className="space-y-3">
                  {project.documents.map((doc, idx) => (
                    <a
                      key={idx}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-gray-200 bg-surface-muted/60 hover:bg-forest-50/60 hover:border-forest-900/30 transition-all group"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-forest-900 text-white flex items-center justify-center flex-shrink-0">
                          <FileText className="w-5 h-5 text-emerald-300" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-charcoal group-hover:text-forest-900 truncate">
                            {doc.title}
                          </h3>
                          <p className="text-xs text-charcoal-subtle mt-0.5">{doc.subtitle}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-forest-900 flex-shrink-0">
                        <Download className="w-3.5 h-3.5" />
                        <span>View PDF</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Verified Location & Landmarks */}
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-subtle">
              <h2 className="text-lg font-bold text-charcoal flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-forest-900" />
                <span>Location & Verified Connectivity</span>
              </h2>
              <p className="text-sm text-charcoal-muted mb-5">{project.location}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.verifiedLandmarks.map((lm, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-gray-100 bg-surface-muted/70 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Landmark className="w-4 h-4 text-forest-700" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-charcoal">{lm.name}</h4>
                      <p className="text-xs text-charcoal-muted mt-0.5">{lm.context}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Plan Transparency Notice */}
              <div className="mt-6 p-4 rounded-2xl bg-amber-50/70 border border-amber-200/90 text-xs text-amber-950 flex items-start gap-2.5 leading-relaxed">
                <Info className="w-4 h-4 text-amber-800 flex-shrink-0 mt-0.5" />
                <p>{project.planNote}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Direct Enquiry Sidebar */}
          <div className="lg:col-span-1 lg:sticky lg:top-24 space-y-6">
            <div className="bg-white rounded-3xl border border-forest-900/20 p-6 shadow-card">
              <div className="pb-5 mb-5 border-b border-gray-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-forest-800">
                  Shree Krishna Construction
                </span>
                <h3 className="text-xl font-bold text-charcoal mt-1">
                  Enquire About {project.name}
                </h3>
                <p className="text-xs text-charcoal-muted mt-1">
                  Pricing is shared directly upon request. Connect for current unit availability, site inspection, and documentation review.
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <a
                  href="tel:9575131552"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4 text-emerald-300" />
                  <span>Call Now: 9575131552</span>
                </a>

                <a
                  href={whatsappProjectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold text-forest-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-forest-800" />
                  <span>WhatsApp for Price</span>
                </a>
              </div>

              {/* Quick Callback Form */}
              <div className="pt-5 border-t border-gray-100">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle mb-3">
                  Request Project Callback
                </h4>

                {submitStatus === 'success' ? (
                  <div className="p-4 rounded-2xl bg-forest-50 border border-forest-200 text-xs text-forest-950 space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-forest-900">
                      <CheckCircle2 className="w-4 h-4 text-forest-700" />
                      <span>Enquiry Registered</span>
                    </div>
                    <p className="text-charcoal-muted">
                      Thank you! Our coordinator will contact you shortly regarding{' '}
                      <strong>{project.name}</strong>.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSidebarSubmit} className="space-y-3">
                    {submitStatus === 'error' && (
                      <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="10-Digit Mobile Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900"
                    />
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 resize-none"
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold text-charcoal bg-surface-muted hover:bg-gray-200 border border-gray-200 transition-colors disabled:opacity-60"
                    >
                      <Send className="w-3.5 h-3.5 text-forest-700" />
                      <span>{isSubmitting ? 'Submitting...' : 'Send Enquiry'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Separate Sections for Each Available Property Category */}
        <div className="space-y-14 pt-6 border-t border-gray-200">
          {project.availableCategories.map((category) => {
            const rawUnits = unitsByCategory[category];
            const isEmpireResidential =
              project.id === 'shree-krishna-empire' &&
              category === 'Residential Properties';
            const displayUnits = isEmpireResidential
              ? filteredResidentialUnits
              : rawUnits;

            return (
              <section key={category} id={category.toLowerCase().replace(/\s+/g, '-')}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-50 border border-forest-100 text-xs font-semibold text-forest-900 mb-2">
                      {getCategoryIcon(category)}
                      <span>{project.name}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">
                      {category} ({rawUnits.length} Units)
                    </h2>
                  </div>

                  {/* Row selector specifically for Shree Krishna Empire's 26 residential plots */}
                  {isEmpireResidential && (
                    <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-surface-muted border border-gray-200">
                      {[
                        { id: 'all', label: 'All Plots (26)' },
                        { id: 'south', label: 'South Row P1–P13' },
                        { id: 'north', label: 'North Row P14–P24' },
                        { id: 'corner', label: 'Corner P25–P26' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() =>
                            setResidentialRowFilter(
                              tab.id as 'all' | 'south' | 'north' | 'corner'
                            )
                          }
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                            residentialRowFilter === tab.id
                              ? 'bg-white text-forest-900 shadow-subtle border border-gray-200/80'
                              : 'text-charcoal-muted hover:text-charcoal'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {displayUnits.map((unit) => (
                    <ProjectUnitCard
                      key={unit.id}
                      unit={unit}
                      projectName={project.name}
                      onEnquire={handleUnitEnquire}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Explore Other Two Main Projects */}
        {otherProjects.length > 0 && (
          <section className="pt-12 border-t border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-forest-800">
                  More Projects in Ujjain
                </span>
                <h2 className="text-2xl font-bold text-charcoal mt-1">
                  Explore Our Other Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-xs font-semibold text-forest-900 hover:underline underline-offset-4"
              >
                View All 3 Projects
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((other) => (
                <Link
                  key={other.id}
                  href={`/projects/${other.slug}`}
                  className="group p-6 rounded-3xl border border-gray-200 bg-surface-muted/60 hover:bg-white hover:border-forest-900/30 hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-forest-50 text-forest-900 border border-forest-100">
                      {other.projectType}
                    </span>
                    <h3 className="text-lg font-bold text-charcoal group-hover:text-forest-900 mt-3 mb-1.5">
                      {other.name}
                    </h3>
                    <p className="text-xs text-charcoal-subtle flex items-center gap-1.5 mb-2">
                      <MapPin className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                      <span>{other.location}</span>
                    </p>
                    <p className="text-xs text-charcoal-muted line-clamp-2">
                      {other.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-200/80 text-xs font-semibold text-forest-900 flex items-center justify-between">
                    <span>{other.availableCategories.join(' • ')}</span>
                    <span>View Details →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Enquiry Modal for Unit / Project Price Inquiries */}
      <EnquiryModal target={enquiryTarget} onClose={() => setEnquiryTarget(null)} />
    </div>
  );
}
