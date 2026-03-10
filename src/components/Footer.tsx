"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  const t = useTranslations();

  const departments = [
    { label: t("services.departmentsList.0.title"), href: "/services" },
    { label: t("services.departmentsList.1.title"), href: "/services" },
    { label: t("services.departmentsList.2.title"), href: "/services" },
    { label: t("services.departmentsList.3.title"), href: "/services" },
    { label: t("services.departmentsList.4.title"), href: "/services" },
    { label: t("services.departmentsList.5.title"), href: "/services" },
  ];

  const siteMap = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.services"), href: "/services" },
    { label: t("nav.projects"), href: "/projects" },
    { label: t("nav.consulting"), href: "/consulting" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  return (
    <footer className="bg-navy-light border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Social */}
          <div>
            <Image
              src="/images/icons/logo-footer.svg"
              alt="Orlanda Engineering"
              width={160}
              height={36}
              className="mb-6"
            />
            <p className="text-text-muted text-sm mb-6">
              {t("contact.email")}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/orlanda-engineering-ou/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent-blue transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.facebook.com/people/Orlanda-Engineering-OU/100094406497988/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent-blue transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/orlanda_engineering/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent-blue transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t("footer.departments")}
            </h4>
            <ul className="space-y-2">
              {departments.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-muted hover:text-accent-blue transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Site Map */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t("footer.siteMap")}
            </h4>
            <ul className="space-y-2">
              {siteMap.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-muted hover:text-accent-blue transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t("footer.contacts")}
            </h4>
            <ul className="space-y-3 text-sm text-text-muted">
              <li>
                <span className="block text-text-secondary font-medium">
                  {t("contact.estonia")}
                </span>
                {t("contact.estoniaPhone")}
              </li>
              <li>
                <span className="block text-text-secondary font-medium">
                  {t("contact.ireland")}
                </span>
                {t("contact.irelandPhone")}
              </li>
              <li>
                <span className="block text-text-secondary font-medium">
                  {t("contact.poland")}
                </span>
                {t("contact.polandPhone")}
              </li>
              <li className="pt-2">
                <a
                  href={`mailto:${t("contact.email")}`}
                  className="text-accent-blue hover:underline"
                >
                  {t("contact.email")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-muted">{t("footer.copyright")}</p>
          <p className="text-xs text-text-muted">{t("footer.privacy")}</p>
        </div>
      </div>
    </footer>
  );
}
