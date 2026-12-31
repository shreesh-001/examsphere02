import React from "react";
import { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery | Exam Sphere - Olympiads & School Events",
  description:
    "View photos from Exam Sphere Olympiads and events, including the GK Olympiad held at Smiling Star Montessori School on 24 December 2026.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
