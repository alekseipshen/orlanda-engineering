import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations();

  const stats = [
    { value: t("stats.projects"), label: t("stats.projectsLabel") },
    { value: t("stats.countries"), label: t("stats.countriesLabel") },
    { value: t("stats.professionals"), label: t("stats.professionalsLabel") },
    { value: t("stats.years"), label: t("stats.yearsLabel") },
  ];

  const pillars = [
    t.raw("services.pillars.0"),
    t.raw("services.pillars.1"),
    t.raw("services.pillars.2"),
    t.raw("services.pillars.3"),
    t.raw("services.pillars.4"),
  ] as Array<{ title: string; text: string }>;

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/facade-left.jpg"
            alt=""
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/80 to-navy" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-gold border border-accent-gold/30 rounded-full mb-6">
                {t("hero.label")}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                {t("hero.title")}
              </h1>
              <p className="text-xl sm:text-2xl text-accent-blue font-medium mb-6">
                {t("hero.subtitle")}
              </p>
              <p className="text-lg text-text-secondary mb-8 max-w-xl">
                {t("hero.description")}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
                >
                  {t("hero.cta")}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold text-text-secondary border border-white/20 hover:border-white/40 hover:text-white rounded-lg transition-colors"
                >
                  {t("nav.getConsultation")}
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="hidden lg:block">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/hero/facade-right.jpg"
                    alt="Facade engineering"
                    width={600}
                    height={700}
                    className="object-cover w-full h-[500px]"
                    priority
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-navy-light border border-white/10 rounded-xl p-6 shadow-xl">
                  <p className="text-3xl font-bold text-accent-gold">500+</p>
                  <p className="text-sm text-text-muted">
                    {t("stats.projectsLabel")}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold text-accent-gold mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-text-muted">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <SectionLabel>{t("about.sectionLabel")}</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                {t("about.title")}
              </h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                {t("about.description")}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-accent-blue hover:text-white font-medium transition-colors"
              >
                {t("common.learnMore")} &rarr;
              </Link>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden">
                  <Image
                    src="/images/team/team-photo-1.jpg"
                    alt="Team"
                    width={300}
                    height={400}
                    className="object-cover w-full h-64"
                  />
                </div>
                <div className="rounded-xl overflow-hidden mt-8">
                  <Image
                    src="/images/team/team-photo-2.jpg"
                    alt="Office"
                    width={300}
                    height={400}
                    className="object-cover w-full h-64"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="py-20 lg:py-28 bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("services.sectionLabel")}</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t("services.title")}
            </h2>
            <p className="text-text-secondary max-w-2xl mb-12">
              {t("services.subtitle")}
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-navy border border-white/5 rounded-xl p-6 h-full hover:border-accent-blue/30 transition-colors group">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent-blue/10 text-accent-blue text-sm font-bold mb-4">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-accent-blue transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
            >
              {t("common.viewAll")} &rarr;
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              {t("contact.subtitle")}
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
              >
                {t("nav.getConsultation")}
              </Link>
              <Link
                href="/consulting"
                className="inline-flex items-center px-8 py-4 text-sm font-semibold text-text-secondary border border-white/20 hover:border-white/40 hover:text-white rounded-lg transition-colors"
              >
                {t("consulting.sectionLabel")} &rarr;
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
