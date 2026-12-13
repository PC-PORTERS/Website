import Image from "next/image";
import Link from "next/link";
import { SITE_LINKS } from "@/data/siteContent";
import { SketchImage } from "./SketchImage";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#get-started", label: "Get Started" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 miiverse-box px-4 py-2.5 sm:px-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[#1f1f24]">
            <Image
              src="/assets/Logo.png"
              alt="SplatPort icon"
              width={40}
              height={40}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-xl font-bold tracking-tight">SplatPort</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-[var(--surface-muted)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="miiverse-btn miiverse-btn-turf px-3.5 py-1.5 text-sm"
          >
            <SketchImage
              src="/assets/Github.png"
              alt=""
              width={18}
              height={18}
              variant="dark-ink"
              className="h-[18px] w-[18px] object-contain"
            />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
