"use client";

import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";
import { MapPin, Phone, Mail, Clock, Users } from "lucide-react";

export default function ContactPage() {
  const t = useTranslations("contact");

  const offices = [
    {
      name: t("estonia"),
      address: t("estoniaAddress"),
      phone: t("estoniaPhone"),
    },
    {
      name: t("turkmenistan"),
      address: t("turkmenistanAddress"),
      phone: t("turkmenistanPhone"),
    },
    {
      name: t("ireland"),
      address: "",
      phone: t("irelandPhone"),
    },
    {
      name: t("poland"),
      address: "",
      phone: t("polandPhone"),
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("sectionLabel")}</SectionLabel>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              {t("title")}
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl">
              {t("subtitle")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-12 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left - Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Email & Hours */}
              <AnimatedSection>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-accent-blue shrink-0" />
                    <a
                      href={`mailto:${t("email")}`}
                      className="text-accent-blue hover:underline"
                    >
                      {t("email")}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-accent-blue shrink-0" />
                    <span className="text-text-secondary">{t("hours")}</span>
                  </div>
                </div>
              </AnimatedSection>

              {/* Offices */}
              <AnimatedSection delay={0.1}>
                <h2 className="text-xl font-bold text-white mb-6">
                  {t("offices")}
                </h2>
                <div className="space-y-6">
                  {offices.map((office) => (
                    <div
                      key={office.name}
                      className="bg-navy-light border border-white/5 rounded-xl p-5"
                    >
                      <h3 className="font-semibold text-white mb-2">
                        {office.name}
                      </h3>
                      {office.address && (
                        <p className="flex items-start gap-2 text-sm text-text-muted mb-1">
                          <MapPin size={14} className="shrink-0 mt-0.5" />
                          {office.address}
                        </p>
                      )}
                      <p className="flex items-center gap-2 text-sm text-text-muted">
                        <Phone size={14} className="shrink-0" />
                        <a
                          href={`tel:${office.phone.replace(/\s/g, "")}`}
                          className="hover:text-accent-blue transition-colors"
                        >
                          {office.phone}
                        </a>
                      </p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              {/* Join Team */}
              <AnimatedSection delay={0.2}>
                <div className="bg-accent-blue/10 border border-accent-blue/20 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Users size={20} className="text-accent-blue" />
                    <h3 className="font-semibold text-white">
                      {t("joinTeam")}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted">{t("joinTeamText")}</p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right - Form */}
            <div className="lg:col-span-3">
              <AnimatedSection delay={0.1}>
                <div className="bg-navy-light border border-white/5 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-8">
                    {t("formTitle")}
                  </h2>
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        {t("formName")}
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-navy border border-white/10 rounded-lg text-white placeholder-text-muted focus:outline-none focus:border-accent-blue transition-colors"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          {t("formEmail")}
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 bg-navy border border-white/10 rounded-lg text-white placeholder-text-muted focus:outline-none focus:border-accent-blue transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          {t("formPhone")}
                        </label>
                        <input
                          type="tel"
                          className="w-full px-4 py-3 bg-navy border border-white/10 rounded-lg text-white placeholder-text-muted focus:outline-none focus:border-accent-blue transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        {t("formMessage")}
                      </label>
                      <textarea
                        rows={5}
                        className="w-full px-4 py-3 bg-navy border border-white/10 rounded-lg text-white placeholder-text-muted focus:outline-none focus:border-accent-blue transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
                    >
                      {t("formSubmit")}
                    </button>
                  </form>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
