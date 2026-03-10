import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";

export default function AboutPage() {
  const t = useTranslations();

  const values = t.raw("about.valuesList") as Array<{
    title: string;
    text: string;
  }>;
  const principles = t.raw("about.principlesList") as Array<{
    title: string;
    text: string;
  }>;
  const teamMembers = t.raw("about.teamMembers") as Array<{
    name: string;
    tags: string;
  }>;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/team/office.jpg"
            alt=""
            fill
            className="object-cover opacity-15"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("about.sectionLabel")}</SectionLabel>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              {t("about.title")}
            </h1>
            <p className="text-lg text-text-secondary max-w-3xl leading-relaxed">
              {t("about.description")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Full Description */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimatedSection>
              <p className="text-text-secondary leading-relaxed text-lg">
                {t("about.descriptionFull")}
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="/images/team/team-photo-1.jpg"
                  alt="Team"
                  width={400}
                  height={500}
                  className="rounded-xl object-cover w-full h-72"
                />
                <Image
                  src="/images/team/team-photo-2.jpg"
                  alt="Office"
                  width={400}
                  height={500}
                  className="rounded-xl object-cover w-full h-72 mt-8"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection>
              <div className="bg-navy border border-white/5 rounded-xl p-8 h-full">
                <h2 className="text-2xl font-bold mb-4 text-accent-blue">
                  {t("about.mission")}
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {t("about.missionText")}
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="bg-navy border border-white/5 rounded-xl p-8 h-full">
                <h2 className="text-2xl font-bold mb-4 text-accent-coral">
                  {t("about.vision")}
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {t("about.visionText")}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("about.values")}</SectionLabel>
            <h2 className="text-3xl font-bold mb-12">{t("about.values")}</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="bg-navy-light border border-white/5 rounded-xl p-6 h-full hover:border-accent-gold/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-accent-gold/10 flex items-center justify-center mb-4">
                    <span className="text-accent-gold font-bold text-sm">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-text-muted">{value.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 bg-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12">
              {t("about.principles")}
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((p, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="text-center p-6">
                  <h3 className="text-lg font-semibold text-accent-blue mb-3">
                    {p.title}
                  </h3>
                  <p className="text-sm text-text-muted">{p.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>{t("about.team")}</SectionLabel>
            <h2 className="text-3xl font-bold mb-12">{t("about.team")}</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="bg-navy-light border border-white/5 rounded-xl p-6 hover:border-accent-blue/30 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center mb-4">
                    <span className="text-accent-blue font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-text-muted">{member.tags}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
