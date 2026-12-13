import type { Metadata } from "next";
import { Fredoka, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "SplatPort — Splatoon 1 Native PC Port (Static Recompilation)",
  description:
    "An unofficial native PC port of Splatoon (Wii U) for Windows and Linux, built through static recompilation with Vulkan 1.3, mouse & gyro controls, and smooth 60 FPS gameplay.",
  openGraph: {
    title: "SplatPort — Splatoon 1 Native PC Port",
    description:
      "Statically recompiled native PC port of Splatoon (Wii U) for Windows & Linux. Bring your own Wii U dump and play natively with Vulkan 1.3.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("splatport-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fredoka.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col selection:bg-[#f02d7d] selection:text-white">
        {children}
      </body>
    </html>
  );
}
