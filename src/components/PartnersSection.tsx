import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building,
  CheckCircle2,
  ExternalLink,
  Gift,
  GraduationCap,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Scale,
  Star,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { partnersData, PartnerInstitution } from "@/data/partnersData";

const PARTNER_TYPE_META: Record<
  NonNullable<PartnerInstitution["type"]>,
  { icon: React.ComponentType<{ className?: string }>; verifiedLabel: string }
> = {
  academic: {
    icon: GraduationCap,
    verifiedLabel: "Verified Institutional Partner",
  },
  legal: {
    icon: Scale,
    verifiedLabel: "Verified Legal Partner",
  },
  adventure: {
    icon: Mountain,
    verifiedLabel: "Verified Expedition Partner",
  },
  corporate: {
    icon: Building,
    verifiedLabel: "Verified Corporate Partner",
  },
};

interface PartnersSectionProps {
  id?: string;
}

/**
 * Shared "Our Partners" showcase rendered on both the Home and About pages.
 */
export default function PartnersSection({ id }: PartnersSectionProps) {
  return (
    <section
      id={id}
      className="bg-slate-50 text-slate-800 py-16 lg:py-24 relative overflow-hidden border-t border-slate-200"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic & Rewards Network"
          title="Our Partners"
          description="Collaborating with reputed educational institutions, colleges, legal advisors, and experiential expedition partners to ensure fair assessments and holistic student growth."
          light={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-7xl mx-auto mb-8">
          {partnersData.map((partner) => {
            const typeMeta = PARTNER_TYPE_META[partner.type || "academic"];
            const BadgeIcon = typeMeta.icon;

            return (
              <div
                key={partner.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-xl hover:border-gold-500 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gold-50 text-gold-700 border border-gold-200">
                      <BadgeIcon className="w-3.5 h-3.5 text-gold-600" />
                      {partner.badge || "Partner"}
                    </span>
                    {partner.rating && (
                      <div className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200">
                        <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                        <span>
                          {partner.rating} Rating ({partner.ratingCount || "Claimed"})
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors mb-2">
                    {partner.name}
                  </h3>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-4">
                    <MapPin className="w-4 h-4 text-gold-600 flex-shrink-0" />
                    <span>
                      {partner.location}
                      {partner.established ? ` • Est. ${partner.established}` : ""}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {partner.description}
                  </p>

                  {partner.rewards && partner.rewards.length > 0 && (
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-gold-50 via-amber-50/70 to-white border border-gold-200 text-xs text-slate-700 mb-4 shadow-sm">
                      <div className="flex items-center gap-1.5 font-bold text-navy-950 uppercase tracking-wider text-[11px] mb-2">
                        <Gift className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                        <span>
                          {partner.rewardsTitle || "Rewards from Exam Sphere Group"}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {partner.rewards.map((reward, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 flex-shrink-0 mt-0.5" />
                            <span>{reward}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 mb-6 space-y-2.5">
                    <div>
                      <strong className="text-slate-800 block mb-0.5">
                        {partner.chamberAddress ? "Office Address:" : "Address:"}
                      </strong>
                      <span>{partner.fullAddress}</span>
                    </div>

                    {partner.chamberAddress && (
                      <div className="pt-2 border-t border-slate-200/60">
                        <strong className="text-slate-800 block mb-0.5">
                          High Court Chamber:
                        </strong>
                        <span>{partner.chamberAddress}</span>
                      </div>
                    )}

                    {partner.specialization && (
                      <div className="pt-2 border-t border-slate-200/60">
                        <strong className="text-slate-800 block mb-0.5">
                          {partner.type === "legal" ? "Practice Areas:" : "Key Offerings:"}
                        </strong>
                        <span className="text-gold-700 font-medium">
                          {partner.specialization}
                        </span>
                      </div>
                    )}

                    {(partner.phone || partner.email) && (
                      <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-slate-700">
                        {partner.phone && (
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                            <a
                              href={`tel:${partner.phone.replace(/[^0-9+]/g, "")}`}
                              className="hover:text-gold-600 transition-colors font-medium"
                            >
                              {partner.phone}
                              {partner.phoneSecondary ? `, ${partner.phoneSecondary}` : ""}
                            </a>
                          </div>
                        )}
                        {partner.email && (
                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                            <a
                              href={`mailto:${partner.email}`}
                              className="hover:text-gold-600 transition-colors font-medium break-all"
                            >
                              {partner.email}
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  {partner.isExternal ? (
                    <a
                      href={partner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-850 active:scale-95 text-white font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm shadow-md hover:shadow-lg transition-all group/btn"
                    >
                      <span>{partner.linkText || "View Profile"}</span>
                      <ExternalLink className="w-4 h-4 text-gold-400 group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  ) : (
                    <Link
                      href={partner.link}
                      className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-850 active:scale-95 text-white font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm shadow-md hover:shadow-lg transition-all group/btn"
                    >
                      <span>{partner.linkText || "Contact Partner"}</span>
                      <ArrowRight className="w-4 h-4 text-gold-400 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  )}

                  <span className="text-xs text-slate-500">
                    {typeMeta.verifiedLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Partnership Network Info Banner */}
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-navy-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gold-500/20 text-gold-400 border border-gold-400/30 mb-3">
              <Building className="w-3.5 h-3.5" />
              <span>Join Our Network</span>
            </div>
            <h4 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
              Partner Your Institution or Firm
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              Join Exam Sphere&apos;s verified testing network. We collaborate with degree colleges, educational institutions, law firms, expedition organizers, and examination centers to conduct secure assessments and reward student merit.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Host Exam Centers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Talent Olympiads</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Student Rewards &amp; Support</span>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <Link
              href="/contact?subject=Partnership%20Inquiry"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 active:scale-95 text-navy-950 font-bold px-7 py-3.5 rounded-full text-xs sm:text-sm shadow-gold transition-all"
            >
              <span>Become a Partner</span>
              <ArrowRight className="w-4 h-4 text-navy-950" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
