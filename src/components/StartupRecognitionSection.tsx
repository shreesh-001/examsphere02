import React from "react";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  Calendar,
  Download,
  ExternalLink,
  FileCheck,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const recognitionDetails = [
  { label: "Recognized Entity", value: "EXAM SPHERE LLP" },
  { label: "Certificate Number", value: "DIPP298938", mono: true },
  { label: "Industry & Sector", value: "Education • Education Technology" },
  { label: "Date of Incorporation", value: "19-08-2026" },
  { label: "Date of Issue", value: "15-12-2026" },
  { label: "Valid Upto", value: "18-08-2036 (10 Years)" },
];

interface StartupRecognitionSectionProps {
  id?: string;
}

/**
 * Showcases Exam Sphere LLP's official DPIIT Startup India Certificate of Recognition.
 */
export default function StartupRecognitionSection({
  id = "recognition",
}: StartupRecognitionSectionProps) {
  return (
    <section
      id={id}
      className="py-16 lg:py-24 bg-white text-slate-800 border-t border-slate-200 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Government Recognition"
          title="Startup India Recognized Enterprise"
          description="EXAM SPHERE LLP is officially recognized by the Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce & Industry, Government of India."
        />

        <div className="max-w-6xl mx-auto bg-slate-50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Certificate Image Preview */}
            <div className="lg:col-span-7">
              <div className="relative w-full aspect-[1.414/1] rounded-2xl overflow-hidden bg-white border-2 border-gold-400/70 shadow-xl group">
                <Image
                  src="/images/startup-india-certificate.jpg"
                  alt="DPIIT Startup India Certificate of Recognition for Exam Sphere LLP (DIPP298938)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-contain object-center"
                />

                <a
                  href="/Exam-Sphere-Startup-India-Certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 bg-navy-950/45 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white font-semibold text-xs sm:text-sm backdrop-blur-[2px]"
                >
                  <span className="p-3 rounded-full bg-gold-500 text-navy-950 shadow-lg">
                    <ExternalLink className="w-5 h-5" />
                  </span>
                  <span>View Full Certificate (PDF)</span>
                </a>
              </div>
              <p className="text-[11px] text-slate-500 text-center mt-3">
                Official Certificate of Recognition issued under the Startup India initiative • Scan QR on certificate to verify with DPIIT
              </p>
            </div>

            {/* Right: Official Details & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
                  <BadgeCheck className="w-4 h-4 text-emerald-600" />
                  <span>DPIIT Certified Startup</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
                  Certificate of Recognition
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  Recognized in the <strong>Education</strong> industry and{" "}
                  <strong>Education Technology</strong> sector by the Government of India, reinforcing institutional trust across our examination and Olympiad operations.
                </p>

                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-sm space-y-2.5">
                  {recognitionDetails.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 text-xs border-b border-slate-100 last:border-b-0 pb-2 last:pb-0"
                    >
                      <span className="text-slate-500 font-medium">
                        {item.label}
                      </span>
                      <span
                        className={`text-right font-semibold text-navy-950 ${
                          item.mono ? "font-mono text-gold-700" : ""
                        }`}
                      >
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Badges + Actions */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900 font-medium border border-navy-100">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                    <span>DPIIT Recognized</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900 font-medium border border-navy-100">
                    <Award className="w-3.5 h-3.5 text-gold-600" />
                    <span>EdTech Sector</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900 font-medium border border-navy-100">
                    <Calendar className="w-3.5 h-3.5 text-gold-600" />
                    <span>Valid till 2036</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="/Exam-Sphere-Startup-India-Certificate.pdf"
                    download="Exam-Sphere-Startup-India-Certificate.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 active:scale-95 text-navy-950 font-bold text-xs sm:text-sm shadow-gold transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Certificate</span>
                  </a>
                  <a
                    href="/Exam-Sphere-Startup-India-Certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy-900 hover:bg-navy-800 active:scale-95 text-white font-semibold text-xs sm:text-sm border border-navy-700 transition-all"
                  >
                    <FileCheck className="w-4 h-4 text-gold-400" />
                    <span>Open PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
