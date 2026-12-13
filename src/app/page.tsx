import Image from "next/image";
import { InkSplashBackdrop } from "@/components/InkSplashBackdrop";
import { Navbar } from "@/components/Navbar";
import { SketchImage } from "@/components/SketchImage";
import { TopInkArea } from "@/components/TopInkArea";
import {
  FEATURES,
  HOW_IT_WORKS_STEPS,
  SITE_LINKS,
} from "@/data/siteContent";
import { getLatestRelease } from "@/lib/github";
import { getInkSplashFiles } from "@/lib/inkSplashes";

export default async function Home() {
  const [release, inkSplashFiles] = await Promise.all([
    getLatestRelease(),
    Promise.resolve(getInkSplashFiles()),
  ]);
  return (
    <div className="relative flex min-h-screen flex-col">
      <InkSplashBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="w-full flex-1 pb-20">
          <TopInkArea files={inkSplashFiles}>
          <div className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6 sm:pt-16">
            {/* SIMPLE CENTERED HERO */}
            <section className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
              <span className="ink-pill-squid inline-block -rotate-1 px-4 py-1 text-xs font-bold uppercase tracking-wider">
                Splatoon 1 • Windows &amp; Linux
              </span>

              <h1 className="text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                Splatoon 1,{" "}
                <span className="underline decoration-4 underline-offset-4 decoration-[#f02d7d]">
                  Recompiled
                </span>{" "}
                for PC.
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-[var(--ink-soft)] sm:text-xl">
                <strong>SplatPort</strong> (SplatPC) turns your own Wii U copy
                into a native PC game with Vulkan 1.3, mouse &amp; gyro controls,
                and smooth 60 FPS gameplay — no emulator needed.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <a
                  href={SITE_LINKS.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="miiverse-btn miiverse-btn-primary px-6 py-3 text-base"
                >
                  <SketchImage
                    src="/assets/Download.png"
                    alt=""
                    width={20}
                    height={20}
                    variant="white-ink"
                    className="h-5 w-5 object-contain"
                  />
                  <span>Download Builder</span>
                </a>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="miiverse-btn miiverse-btn-neutral px-5 py-3 text-base"
                >
                  <SketchImage
                    src="/assets/Github.png"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                  <span>GitHub</span>
                </a>
                <a
                  href={SITE_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="miiverse-btn miiverse-btn-neutral px-5 py-3 text-base"
                >
                  <SketchImage
                    src="/assets/Discord.png"
                    alt=""
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain"
                  />
                  <span>Discord</span>
                </a>
              </div>

              <p className="text-sm font-medium text-[var(--ink-soft)]">
                <a
                  href={release.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[var(--ink)]"
                >
                  {release.isPrerelease ? "WIP" : "Latest"} ({release.tagName})
                </a>{" "}
                • Open Source (MPL-2.0) • Requires your own Wii U dump
              </p>
            </section>

            {/* SCROLL ARROW */}
            <div className="py-12 flex justify-center sm:py-14">
              <a
                href="#features"
                aria-label="Scroll down"
                className="transition-transform hover:translate-y-1"
              >
                <SketchImage
                  src="/assets/SeeDown.png"
                  alt="Hand-drawn arrow pointing down"
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
              </a>
            </div>
          </div>
          </TopInkArea>

          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
            {/* FEATURES */}
          <section id="features" className="scroll-mt-24 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why SplatPort?
            </h2>

            <div className="grid gap-5 md:grid-cols-3">
              {FEATURES.map((feature) => (
                <article
                  key={feature.title}
                  className="miiverse-box flex flex-col gap-3 p-6"
                >
                  <span className="miiverse-box-flat w-fit px-3 py-0.5 text-xs font-bold tracking-wider">
                    {feature.badge}
                  </span>
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                  <p className="text-base leading-relaxed text-[var(--ink-soft)]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section id="how-it-works" className="mt-20 scroll-mt-24 space-y-6">
            <div className="space-y-1">
              <span className="ink-pill-turf inline-block -rotate-1 px-3 py-0.5 text-xs font-bold uppercase tracking-wider">
                How It Works
              </span>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                From Wii U Dump to Native PC Build
              </h2>
            </div>

            <div className="miiverse-box p-5 sm:p-8">
              <div className="miiverse-box-flat flex items-center justify-center p-4 sm:p-6">
                <SketchImage
                  src="/assets/HowItWorks.png"
                  alt="Hand-drawn diagram: Wii U Game (ROM) goes into Builder (Engine) to produce the Final Port"
                  width={1080}
                  height={720}
                  className="h-auto max-h-[340px] w-full max-w-2xl object-contain"
                />
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {HOW_IT_WORKS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="miiverse-box-flat space-y-1.5 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[var(--ink)] bg-[var(--surface)] text-sm font-bold">
                        {item.step}
                      </span>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-soft)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* GET STARTED + SQUID MASCOT */}
          <section id="get-started" className="mt-20 scroll-mt-24 space-y-6">
            <div className="miiverse-box p-6 sm:p-8">
              <div className="grid items-center gap-6 md:grid-cols-12">
                <div className="flex flex-col items-center gap-4 sm:flex-row md:col-span-7">
                  <SketchImage
                    src="/assets/Squid.png"
                    alt="Hand-drawn smiling Splatoon squid"
                    width={130}
                    height={130}
                    className="h-28 w-28 shrink-0 object-contain"
                  />
                  <div className="space-y-2 text-center sm:text-left">
                    <h2 className="text-2xl font-bold sm:text-3xl">
                      Ready to Build Your Copy?
                    </h2>
                    <p className="text-base text-[var(--ink-soft)]">
                      Grab <strong>SplatPC Builder</strong> for Windows (
                      <code className="font-mono text-sm">.zip</code>) or Linux
                      (<code className="font-mono text-sm">.AppImage</code>),
                      point it at your Wii U dump, and press{" "}
                      <code className="font-mono text-sm">Esc</code> in-game for
                      controls &amp; FPS options.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center md:col-span-2">
                  <SketchImage
                    src="/assets/Arrow1.png"
                    alt="Hand-drawn wavy arrow"
                    width={220}
                    height={70}
                    className="h-12 w-36 object-contain md:w-full"
                  />
                </div>

                <div className="flex flex-col gap-3 md:col-span-3">
                  <a
                    href={SITE_LINKS.releases}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="miiverse-btn miiverse-btn-primary w-full px-5 py-3 text-base"
                  >
                    <SketchImage
                      src="/assets/Download.png"
                      alt=""
                      width={20}
                      height={20}
                      variant="white-ink"
                      className="h-5 w-5 object-contain"
                    />
                    <span>Get Latest Release</span>
                  </a>
                  <a
                    href={SITE_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="miiverse-btn miiverse-btn-neutral w-full px-5 py-2.5 text-sm"
                  >
                    <SketchImage
                      src="/assets/Github.png"
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] object-contain"
                    />
                    <span>View Source on GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="miiverse-box flex flex-col gap-4 p-6">
                <div className="flex items-center gap-4">
                  <div className="miiverse-box-flat flex h-16 w-16 shrink-0 items-center justify-center p-2">
                    <SketchImage
                      src="/assets/Build.png"
                      alt="Hand-drawn hammer for building the port"
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                      Requirements
                    </span>
                    <h3 className="text-2xl font-bold">To Build</h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                  64-bit Windows 10/11 or Linux, 4-core x86_64 CPU, 8 GB RAM
                  (16 GB recommended), ~40 GB temporary free space, CMake ≥
                  3.20 + C++20 compiler, and your own dumped Wii U Splatoon
                  files.
                </p>
              </div>

              <div className="miiverse-box flex flex-col gap-4 p-6">
                <div className="flex items-center gap-4">
                  <div className="miiverse-box-flat flex h-16 w-16 shrink-0 items-center justify-center p-2.5">
                    <SketchImage
                      src="/assets/Run.png"
                      alt="Hand-drawn play icon for running the game"
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                      Requirements
                    </span>
                    <h3 className="text-2xl font-bold">To Run</h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                  64-bit Windows 10/11 or Linux, 4-core CPU, 4 GB RAM, a Vulkan
                  1.3 GPU (2 GB+ VRAM; NVIDIA tested baseline, AMD
                  experimental), and ~6 GB storage for the game and shader
                  cache.
                </p>
              </div>
            </div>

            <div className="miiverse-box flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold">100% Legal &amp; Local</h3>
                <p className="text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                  No Nintendo code, textures, models, keys, or firmware live in
                  the repository. Everything compiles locally on your own PC
                  from a copy of <em>Splatoon</em> you legally own and dumped
                  yourself.
                </p>
              </div>
              <span className="miiverse-box-flat w-fit shrink-0 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                MPL-2.0
              </span>
            </div>
            </section>
          </div>
        </main>

        {/* SIMPLE FOOTER */}
        <footer className="px-4 pb-8 sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col gap-4 miiverse-box p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[#1f1f24]">
                <Image
                  src="/assets/Logo.png"
                  alt="SplatPort logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-sm">
                <p className="font-bold">SplatPort / SplatPC</p>
                <p className="text-xs text-[var(--ink-soft)]">
                  Fork of{" "}
                  <a
                    href={SITE_LINKS.rebrewU}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    RebrewU
                  </a>{" "}
                  • SDL3 &amp; Vulkan 1.3
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm">
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="miiverse-btn miiverse-btn-neutral px-3.5 py-1.5"
              >
                <SketchImage
                  src="/assets/Github.png"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] object-contain"
                />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="miiverse-btn miiverse-btn-neutral px-3.5 py-1.5"
              >
                <SketchImage
                  src="/assets/Discord.png"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] object-contain"
                />
                <span>Discord</span>
              </a>
            </div>
          </div>

          <p className="mx-auto mt-4 max-w-5xl text-center text-xs text-[var(--ink-soft)]">
            Splatoon is a trademark of Nintendo. Unofficial preservation
            project, not affiliated with or endorsed by Nintendo.
          </p>
        </footer>
      </div>
    </div>
  );
}
