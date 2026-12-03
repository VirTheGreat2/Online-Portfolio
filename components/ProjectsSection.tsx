"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import ThreeDCard from "@/components/ThreeDCard";
import { ArrowUpRight, Code2, X, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectImage {
  src: string;
  label: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  images?: ProjectImage[];
  live_url?: string;
}

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      setCurrentImageIndex(0);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const activeImages: ProjectImage[] = selectedProject
    ? selectedProject.images && selectedProject.images.length > 0
      ? selectedProject.images
      : selectedProject.image
      ? [{ src: selectedProject.image, label: selectedProject.title }]
      : []
    : [];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImages.length <= 1) return;
    setCurrentImageIndex((prev) => (prev === 0 ? activeImages.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImages.length <= 1) return;
    setCurrentImageIndex((prev) => (prev === activeImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        {projects.map((p) => {
          const cardImages = p.images && p.images.length > 0 ? p.images : p.image ? [{ src: p.image, label: p.title }] : [];
          const thumb = cardImages[0];

          return (
            <div key={p.id} onClick={() => setSelectedProject(p)} className="cursor-pointer h-full">
              <ThreeDCard className="h-full">
                <article className="h-full rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col border border-red-500/30 bg-black/90 hover:shadow-[0_0_30px_rgba(239,68,68,0.25)] transition-all group">
                  <div className="aspect-video bg-gradient-to-br from-red-950/40 via-black to-neutral-950 flex flex-col items-center justify-center border-b border-red-500/25 relative overflow-hidden">
                    {thumb ? (
                      <>
                        <Image src={thumb.src} alt={p.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-xs text-red-400 border border-red-500/30">
                          {p.category}
                        </span>
                        {cardImages.length > 1 && (
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-[10px] font-medium text-red-300 border border-red-500/40">
                            {cardImages.length} images
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <Code2 className="w-10 h-10 text-red-500/70 mb-2 text-red-500" />
                        <span className="text-xs text-red-400/80">{p.category}</span>
                      </>
                    )}
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-red-400 transition-colors">{p.title}</h3>
                      <p className="text-neutral-300 text-sm leading-relaxed line-clamp-3">{p.description}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-red-500/10">
                      <span className="text-xs font-semibold text-red-400 hover:text-red-300 inline-flex items-center gap-1">
                        Read full details &rarr;
                      </span>
                      {p.live_url && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(p.live_url, "_blank");
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-white transition-colors p-1"
                        >
                          Live site <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </ThreeDCard>
            </div>
          );
        })}
      </div>

      {mounted && selectedProject && createPortal(
        <div className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl my-auto">
            {/* Close button placed right outside the top-right corner of the card */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-11 h-11 rounded-full bg-neutral-900 border-2 border-red-500/80 flex items-center justify-center text-white hover:bg-red-600 transition-all shadow-[0_0_20px_rgba(239,68,68,0.5)] z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Maximized card with very little space for scrollbar */}
            <div className="max-h-[85vh] overflow-y-auto rounded-3xl bg-neutral-950 border border-red-500/40 p-6 sm:p-8 shadow-[0_0_60px_rgba(239,68,68,0.35)] pr-3 sm:pr-4">
              <div className="space-y-6">
                {activeImages.length > 0 && (
                  <div className="space-y-2">
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-red-500/30 bg-black group">
                      <Image
                        src={activeImages[currentImageIndex].src}
                        alt={activeImages[currentImageIndex].label}
                        fill
                        sizes="(max-width: 768px) 100vw, 700px"
                        className="object-cover transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                      {/* Image label badge */}
                      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md text-xs font-semibold text-red-400 border border-red-500/40 shadow-md">
                        {activeImages[currentImageIndex].label}
                      </span>

                      {/* Counter indicator */}
                      {activeImages.length > 1 && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-xs font-bold text-white border border-red-500/40 shadow-md">
                          {currentImageIndex + 1} / {activeImages.length}
                        </span>
                      )}

                      {/* Next / Previous Buttons */}
                      {activeImages.length > 1 && (
                        <>
                          <button
                            onClick={handlePrevImage}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-red-600/90 text-white border border-red-500/40 flex items-center justify-center transition-all shadow-lg backdrop-blur-md"
                            aria-label="Previous image"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={handleNextImage}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-red-600/90 text-white border border-red-500/40 flex items-center justify-center transition-all shadow-lg backdrop-blur-md"
                            aria-label="Next image"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <span className="px-3 py-1 rounded-lg bg-red-950/60 text-xs font-semibold text-red-400 border border-red-500/30 inline-block">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">{selectedProject.title}</h2>
                </div>

                <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed whitespace-pre-line border-t border-red-500/20 pt-4">
                  {selectedProject.description}
                </div>

                {selectedProject.live_url && (
                  <div className="pt-4 border-t border-red-500/25 flex justify-end">
                    <a
                      href={selectedProject.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all flex items-center gap-2 border border-red-400/40"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
