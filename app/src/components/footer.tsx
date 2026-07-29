import Image from "next/image";
import Link from "next/link";
import * as TablerIcons from "@tabler/icons-react";
import { getFooterData } from "../lib/getData";
import type { FooterVariant, FooterLink, FooterColumn } from "../types/event";
import type { SVGProps } from "react";

const buildEventHref = (href: string | undefined) => {
  if (!href) return "/event#event-page-top";

  if (href === "/event") {
    return "/event#event-page-top";
  }

  if (href.startsWith("/event")) {
    return `${href}#event-page-top`;
  }

  return href;
};

const socialIconMap: Record<string, string> = {
  facebook: "IconBrandFacebook",
  instagram: "IconBrandInstagram",
  twitter: "IconBrandTwitter",
  linkedin: "IconBrandLinkedin",
  whatsapp: "IconBrandWhatsapp",
};

const contactIconMap: Record<string, string> = {
  location: "IconMapPin",
  email: "IconMail",
  phone: "IconPhone",
};

const renderIcon = (iconName: string, className: string) => {
  const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
  const IconComp = icons[iconName] ?? TablerIcons.IconSparkles;
  const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
  return <C className={className} />;
};

const Footer = () => {
  const data = getFooterData() as FooterVariant;
  const columns = (data.footerColumns ?? []) as FooterColumn[];
  const socialLinks = (data.footerSocialLinks ?? []) as FooterLink[];
  const legalLinks = (data.footerLegalLinks ?? []) as FooterLink[];

  return (
    <div className="w-full bg-white pt-10 sm:pt-14 lg:pt-16">
      <footer className="w-full rounded-t-[2.5rem] bg-[#230f20] border-t-[6px] border-[#e91e63] pt-16 pb-8 font-sans">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
            {/* Logo and Social */}
            <div className="space-y-4">
              <Link href="/">
                {data.logoImage ? (
                  <div className="flex items-center ">
                    <div className="flex h-16 w-16 items-center justify-center">
                      <Image
                        src={data.logoImage}
                        alt={data.logoImageTitle ?? data.logo ?? "Logo"}
                        width={64}
                        height={64}
                        className="object-contain"
                      />
                    </div>
                    <div className="flex items-center">
                      <span className="text-white text-lg font-semibold">{data.logo}</span>
                      {data.logoTag && (
                        <span className="text-[#d61b58] text-md font-bold uppercase">
                          {data.logoTag}
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-white text-lg font-semibold">{data.logo ?? "Gen-z"}</div>
                )}

                {data.desc && (
                  <p className="text-md leading-relaxed text-slate-300 max-w-md">
                    {data.desc}
                  </p>
                )}
              </Link>
              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-4 pt-4">
                  {socialLinks.map((item, idx: number) => {
                    const label = (item.label ?? "").toString().toLowerCase();
                    const iconName = socialIconMap[label] ?? "IconSparkles";
                    return (
                      <Link
                        key={idx}
                        href={item.href ?? '#'}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white bg-white/5 text-[#e91e63] transition hover:border-[#e91e63]"
                      >
                        {renderIcon(iconName, "h-5 w-5")}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {columns.map((column, idx: number) => (
              <div key={idx}>
                <h3 className="text-md font-semibold text-[#e91e63] mb-6">
                  {column.title}
                </h3>
                <div className="space-y-4">
                  {(column.links ?? []).map((link: FooterLink, linkIdx: number) => (
                    <Link
                      key={linkIdx}
                      href={buildEventHref(link.href)}
                      className="block text-sm text-slate-300 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div>
              <h3 className="text-md font-semibold text-[#e91e63] mb-6">
                Contact Us
              </h3>
              <div className="space-y-4">
                {data.footerContact?.phone && (
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center text-[#e91e63]">
                      {renderIcon(contactIconMap.phone, "h-4 w-4")}
                    </span>
                    <p className="text-sm text-slate-300">
                      {data.footerContact.phone}
                    </p>
                  </div>
                )}
                {data.footerContact?.email && (
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center text-[#e91e63]">
                      {renderIcon(contactIconMap.email, "h-4 w-4")}
                    </span>
                    <p className="text-sm text-slate-300">
                      {data.footerContact.email}
                    </p>
                  </div>
                )}
                {data.footerContact?.location && (
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center text-[#e91e63]">
                      {renderIcon(contactIconMap.location, "h-4 w-4")}
                    </span>
                    <p className="text-sm text-slate-300">
                      {data.footerContact.location}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-slate-600  flex flex-col items-center gap-3 md:flex-row md:justify-between md:items-center">
            <p className="text-sm text-slate-400">
              {data.copyrightText}
            </p>
            {legalLinks.length > 0 && (
              <div className="flex flex-wrap justify-center gap-4 md:justify-end md:gap-6">
                {legalLinks.map((link: FooterLink, idx: number) => (
                  <Link
                    key={idx}
                    href={link.href ?? '#'}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
