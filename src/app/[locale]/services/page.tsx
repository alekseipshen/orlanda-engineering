import { useTranslations } from "next-intl";
import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";

const departmentImages: Record<string, string> = {
  ventilated: "/images/projects/maison-tower.jpg",
  steel: "/images/projects/steel-structures-card.jpg",
  aluminum: "/images/projects/aluminum-card.jpg",
  railings: "/images/projects/railings-card.jpg",
  reverse: "/images/projects/reverse-eng-card.jpg",
  smart: "/images/hero/departments-hero.jpg",
};

export default function ServicesPage() {
  const t = useTranslations();

  const pillars = t.raw("services.pillars") as Array<{
    title: string;
    text: string;
  }>;
  const departments = t.raw("services.departmentsList") as Array<{
    id: string;
    title: string;
    description: string;
    items: string[];
  }>;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/departments-hero.jpg"
            alt=""
            fill
            className="object-cover opacity-15"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("services.sectionLabel")}</SectionLabel>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              {t("services.title")}
            </h1>
            <p className="text-lg text-text-secondary max-w-3xl">
              {t("services.subtitle")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* 5 Pillars */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="bg-navy-light border border-white/5 rounded-xl p-6 h-full hover:border-accent-blue/30 transition-colors group">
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
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold mb-12">
              {t("services.departments")}
            </h2>
          </AnimatedSection>

          <div className="space-y-12">
            {departments.map((dept, i) => (
              <AnimatedSection key={dept.id} delay={0.05}>
                <div
                  className={`grid md:grid-cols-2 gap-8 items-center ${
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className={i % 2 === 1 ? "md:order-2" : ""}>
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src={departmentImages[dept.id]}
                        alt={dept.title}
                        width={600}
                        height={400}
                        className="object-cover w-full h-64 md:h-80"
                      />
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "md:order-1" : ""}>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {dept.title}
                    </h3>
                    <p className="text-text-secondary mb-6 leading-relaxed">
                      {dept.description}
                    </p>
                    <ul className="space-y-2">
                      {dept.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-text-muted"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-gold shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
