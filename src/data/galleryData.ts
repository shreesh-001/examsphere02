export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  objectPosition?: "center" | "top";
}

export interface GalleryEvent {
  id: string;
  title: string;
  schoolName: string;
  date: string;
  category: string;
  summary: string;
  highlights: string[];
  photos: GalleryPhoto[];
}

export interface GallerySubsection {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  events: GalleryEvent[];
}

export const gallerySubsections: GallerySubsection[] = [
  {
    id: "dec-2026-at-glance",
    eyebrow: "Monthly Highlights",
    title: "Dec 2026 at Glance",
    description:
      "A look back at our December 2026 school Olympiad milestones, assessment sessions, and award recognitions.",
    events: [
      {
        id: "smiling-star-gk-olympiad-2026",
        title: "General Knowledge (GK) Olympiad 2026",
        schoolName: "Smiling Star Montessori School",
        date: "24 December 2026 (24/12/2026)",
        category: "GK Olympiad • School Assessment",
        summary:
          "Successfully conducted the Exam Sphere General Knowledge Olympiad at Smiling Star Montessori School on 24/12/2026, featuring invigilated classroom examinations, certificate and medal distribution, and institutional recognition.",
        highlights: [
          "Invigilated Classroom Assessment",
          "Certificate & Medal Distribution",
          "School Leadership Appreciation",
        ],
        photos: [
          {
            id: "ssms-1",
            src: "/images/gallery/smiling-star-gk-olympiad-2026/photo-1.jpg",
            alt: "Students writing the GK Olympiad under supervision at Smiling Star Montessori School",
            caption:
              "Students focused during the General Knowledge Olympiad examination under dedicated invigilation.",
            tag: "Examination Hall",
            objectPosition: "center",
          },
          {
            id: "ssms-2",
            src: "/images/gallery/smiling-star-gk-olympiad-2026/photo-2.jpg",
            alt: "Exam Sphere invigilator overseeing classroom test at Smiling Star Montessori School",
            caption:
              "Calm, fair, and disciplined test environment monitored by Exam Sphere invigilation staff.",
            tag: "Invigilation",
            objectPosition: "center",
          },
          {
            id: "ssms-3",
            src: "/images/gallery/smiling-star-gk-olympiad-2026/photo-3.jpg",
            alt: "Classroom view of students taking the GK Olympiad on 24/12/2026",
            caption:
              "Participating students attempting the GK Olympiad question papers across well-organized desks.",
            tag: "Student Participation",
            objectPosition: "center",
          },
          {
            id: "ssms-4",
            src: "/images/gallery/smiling-star-gk-olympiad-2026/photo-4.jpg",
            alt: "Student receiving Exam Sphere certificate at Smiling Star Montessori School",
            caption:
              "Presentation of official Exam Sphere certificates by leadership and school faculty.",
            tag: "Certificate Ceremony",
            objectPosition: "top",
          },
          {
            id: "ssms-5",
            src: "/images/gallery/smiling-star-gk-olympiad-2026/photo-5.jpg",
            alt: "Top performer honored with medal and Exam Sphere certificate",
            caption:
              "Celebrating academic excellence with medals and official Exam Sphere certificates of achievement.",
            tag: "Medal & Awards",
            objectPosition: "center",
          },
          {
            id: "ssms-6",
            src: "/images/gallery/smiling-star-gk-olympiad-2026/photo-6.jpg",
            alt: "Exam Sphere founder Ashwani Kumar presenting institutional memento at Smiling Star Montessori School",
            caption:
              "Exam Sphere Co-Founder & CEO Ashwani Kumar presenting a token of appreciation to school leadership.",
            tag: "School Partnership",
            objectPosition: "top",
          },
        ],
      },
    ],
  },
];
