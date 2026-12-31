"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  Calendar,
  School,
  Award,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { gallerySubsections, GalleryPhoto } from "@/data/galleryData";

interface ActiveLightbox {
  photos: GalleryPhoto[];
  index: number;
  eventTitle: string;
  schoolName: string;
  date: string;
}

export default function GalleryClient() {
  const [lightbox, setLightbox] = useState<ActiveLightbox | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const showPrev = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex =
        (prev.index - 1 + prev.photos.length) % prev.photos.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + 1) % prev.photos.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, closeLightbox, showPrev, showNext]);

  const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* 1. Header Banner */}
      <section className="bg-navy-950 text-white py-18 lg:py-22 relative overflow-hidden border-b border-navy-800">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 opacity-95" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-gold-500/20 text-gold-300 border border-gold-400/30">
            <Camera className="w-3.5 h-3.5 text-gold-400" />
            <span>Exam Sphere Gallery</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5">
            Moments of Academic{" "}
            <span className="text-gold-400">Excellence &amp; Recognition</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Highlights from our Olympiads, school assessments, award ceremonies, and institutional partnerships across India.
          </p>
        </div>
      </section>

      {/* 2. Gallery Subsections */}
      <section className="py-14 lg:py-20 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {gallerySubsections.map((subsection) => (
            <div
              key={subsection.id}
              id={subsection.id}
              className="scroll-mt-24 space-y-8"
            >
              {/* Subsection Header ("Dec 2026 at Glance") */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-gold-400/50">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-2 bg-navy-900 text-gold-300 border border-navy-800">
                    <Calendar className="w-3.5 h-3.5 text-gold-400" />
                    <span>{subsection.eyebrow}</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
                    {subsection.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
                    {subsection.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-navy-900 self-start md:self-auto">
                  <Camera className="w-4 h-4 text-gold-600" />
                  <span>
                    {subsection.events.reduce(
                      (total, ev) => total + ev.photos.length,
                      0
                    )}{" "}
                    Photos • {subsection.events.length} Event
                    {subsection.events.length > 1 ? "s" : ""}
                  </span>
                </span>
              </div>

              {/* Events inside this Subsection */}
              <div className="space-y-12">
                {subsection.events.map((event) => (
                  <div
                    key={event.id}
                    id={event.id}
                    className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-lg"
                  >
                    {/* Event Header */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-slate-200">
                      <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gold-50 text-gold-700 border border-gold-200">
                            <Award className="w-3.5 h-3.5 text-gold-600" />
                            <span>{event.category}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-navy-50 text-navy-900 border border-navy-100">
                            <Calendar className="w-3.5 h-3.5 text-gold-600" />
                            <span>{event.date}</span>
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
                          {event.title}
                        </h3>

                        <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gold-700 mb-3">
                          <School className="w-4 h-4 text-gold-600 flex-shrink-0" />
                          <span>{event.schoolName}</span>
                        </div>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {event.summary}
                        </p>
                      </div>

                      {/* Event Highlights Pill Stack */}
                      <div className="flex flex-col gap-2 lg:items-end flex-shrink-0">
                        {event.highlights.map((hl) => (
                          <div
                            key={hl}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-navy-900"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Photo Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {event.photos.map((photo, idx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              photos: event.photos,
                              index: idx,
                              eventTitle: event.title,
                              schoolName: event.schoolName,
                              date: event.date,
                            })
                          }
                          className="group text-left bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-gold-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col focus:outline-none focus:ring-2 focus:ring-gold-500"
                        >
                          <div className="relative w-full aspect-[4/3] bg-navy-950 overflow-hidden">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className={`object-cover ${
                                photo.objectPosition === "top"
                                  ? "object-top"
                                  : "object-center"
                              } group-hover:scale-105 transition-transform duration-500`}
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-navy-950/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gold-500 text-navy-950 text-xs font-bold shadow-lg">
                                <Maximize2 className="w-3.5 h-3.5" />
                                <span>View Full Photo</span>
                              </span>
                            </div>

                            {/* Tag badge */}
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy-950/85 backdrop-blur-sm text-gold-300 text-[11px] font-semibold border border-gold-400/30">
                              {photo.tag}
                            </span>
                          </div>

                          <div className="p-4 flex-grow flex items-center">
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {photo.caption}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* CTA Strip to Host Olympiad */}
          <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white rounded-3xl p-8 sm:p-10 border border-navy-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block mb-1">
                Host Exam Sphere Olympiads
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
                Want to Conduct an Olympiad at Your School?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Partner with Exam Sphere LLP for structured, transparent Olympiad examinations complete with invigilated conduct, diagnostic SPAR reports, medals, and verifiable certificates.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link
                href="/olympiads#register-school"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 active:scale-95 text-navy-950 font-bold px-6 py-3 rounded-full text-xs sm:text-sm shadow-gold transition-all"
              >
                <span>Register Your School</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-navy-850 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded-full text-xs sm:text-sm border border-navy-700 transition-all"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fullscreen Lightbox Modal */}
      {lightbox && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between gap-4 text-white mb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block">
                {lightbox.schoolName} • {lightbox.date}
              </span>
              <span className="text-xs sm:text-sm text-slate-300">
                Photo {lightbox.index + 1} of {lightbox.photos.length} — {activePhoto.tag}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="p-2.5 rounded-full bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 border border-navy-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative w-full max-w-5xl h-[65vh] sm:h-[75vh] bg-black/40 rounded-2xl border border-navy-800 overflow-hidden flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-navy-950/80 hover:bg-gold-500 text-white hover:text-navy-950 border border-navy-700 shadow-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-navy-950/80 hover:bg-gold-500 text-white hover:text-navy-950 border border-navy-700 shadow-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Bottom Caption */}
          <div
            className="w-full max-w-4xl text-center mt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
