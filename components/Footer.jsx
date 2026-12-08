
import Link from "next/link";
import { categoryKeyFromLabel } from "@/lib/categories";
import { navCategories, siteConfig, socialLinks } from "@/lib/site";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  const headingClass =
    "m-0 mb-[14px] font-['Arial','Helvetica',sans-serif] text-[#aeb8be] text-[11px] font-normal uppercase tracking-[.14em]";

  const linkClass =
    "block text-[#e5e8ea] font-['Georgia','Times_New_Roman',serif] text-[15px] leading-[1.4] py-[6px] transition-colors hover:text-[#efb3ba]";

  return (
    <footer className="bg-[#101c27] text-white pt-[36px] max-[780px]:pt-[30px]">
      <div className="w-full max-w-[1240px] px-[24px] max-[780px]:px-[18px] mx-auto">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] max-[1024px]:grid-cols-2 max-[480px]:grid-cols-1 gap-[24px] max-[780px]:gap-[28px] pb-[28px]">

          {/* Branding */}
          <div className="min-w-0 max-[1024px]:col-span-2 max-[480px]:col-span-1">

            <span className="block font-['Arial','Helvetica',sans-serif] text-[10px] tracking-[.35em] uppercase">
              BusinessStandard.org
            </span>

            <strong className="block mt-[4px] text-[#f3d7da] font-bold font-['Georgia','Times_New_Roman',serif] text-[35px] max-[480px]:text-[30px] tracking-[.08em] leading-[1.25]">
              <span className="block">BUSINESS</span>
              <span className="block">STANDARD</span>
            </strong>

            <p className="m-0 mt-[6px] text-[#abb6bd] font-['Georgia','Times_New_Roman',serif] text-[16px] leading-[1.55]">
              {siteConfig.tagline}
            </p>

            <p className="m-0 mt-[6px] max-w-[340px] text-[#7f919c] font-['Arial','Helvetica',sans-serif] text-[12px] leading-[1.5]">
              Independent, source-visible news for U.S. readers.
              Editorial illustrations are conceptual and never
              presented as documentary evidence.
            </p>

            {/* Social Media Icons */}
            <div className="flex flex-wrap items-center gap-[10px] mt-[18px]">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  title={social.label}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-white/25 text-[#e5e8ea] transition-colors hover:border-[#efb3ba] hover:text-[#efb3ba]"
                >
                  <SocialIcon name={social.name} size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Sections */}
          <div className="min-w-0">
            <h2 className={headingClass}>
              Sections
            </h2>

            {navCategories.map((category) => (
              <Link
                key={category}
                className={linkClass}
                href={`/${categoryKeyFromLabel(category)}`}
              >
                {category}
              </Link>
            ))}
          </div>

          {/* Publication */}
          <div className="min-w-0">
            <h2 className={headingClass}>
              Publication
            </h2>

            <Link className={linkClass} href="/about">
              About us
            </Link>

            <Link className={linkClass} href="/contact">
              Contact
            </Link>

            <Link className={linkClass} href="/editorial-standards">
              Editorial standards
            </Link>

            <Link className={linkClass} href="/corrections">
              Corrections policy
            </Link>

            <Link className={linkClass} href="/corrections-log">
              Corrections log
            </Link>

            <Link className={linkClass} href="/ownership-and-funding">
              Ownership &amp; funding
            </Link>
          </div>

          {/* Legal & Disclosures */}
          <div className="min-w-0">
            <h2 className={headingClass}>
              Legal &amp; Disclosures
            </h2>

            <Link className={linkClass} href="/privacy">
              Privacy policy
            </Link>

            <Link className={linkClass} href="/terms">
              Terms &amp; conditions
            </Link>

            <Link className={linkClass} href="/conflicts-of-interest">
              Conflicts of interest
            </Link>

            <Link className={linkClass} href="/advertising-and-sponsorship">
              Advertising &amp; sponsorship
            </Link>
          </div>
        </div>

        {/* Copyright and Editorial Transparency */}
        <div className="flex items-center justify-between max-[780px]:flex-col max-[780px]:items-start gap-[20px] max-[780px]:gap-[10px] py-[18px] border-t border-white/15 text-[#8f9aa1] font-['Arial','Helvetica',sans-serif] text-[12px]">

          <span>
            © 2026 {siteConfig.name}. All rights reserved.
          </span>

          <span className="text-right max-[780px]:text-left">
            BusinessStandard.org · Every story shows its sources
            and editorial review status.
          </span>

        </div>
      </div>
    </footer>
  );
}
