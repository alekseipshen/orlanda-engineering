import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";
import { CheckCircle2 } from "lucide-react";

export default function ConsultingPage() {
  const t = useTranslations("consulting");
  const tNav = useTranslations("nav");

  const services = t.raw("servicesList") as string[];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("sectionLabel")}</SectionLabel>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              {t("title")}
            </h1>
            <p className="text-lg text-text-secondary max-w-3xl leading-relaxed">
              {t("description")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Details */}
      <section className="py-20 bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimatedSection>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                {t("details")}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
              >
                {tNav("getConsultation")}
              </Link>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h2 className="text-2xl font-bold mb-8 text-white">
                {t("servicesTitle")}
              </h2>
              <ul className="space-y-4">
                {services.map((service, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-accent-gold shrink-0 mt-0.5"
                    />
                    <span className="text-text-secondary">{service}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-navy-lighter border border-white/5 rounded-xl p-8">
              <p className="text-sm text-text-muted italic leading-relaxed">
                {t("disclaimer")}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
