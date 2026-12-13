export const SITE_LINKS = {
  github: "https://github.com/PC-PORTERS/SplatPC-Splatoon-Native-PC-Port",
  releases: "https://github.com/PC-PORTERS/SplatPC-Splatoon-Native-PC-Port/releases",
  issues: "https://github.com/PC-PORTERS/SplatPC-Splatoon-Native-PC-Port/issues",
  discord: "https://discord.gg/a3HkVuuufx",
  rebrewU: "https://github.com/ApfelTeeSaft/RebrewU",
} as const;

export interface FeatureHighlight {
  badge: string;
  title: string;
  description: string;
}

export const FEATURES: FeatureHighlight[] = [
  {
    badge: "FULL GAME",
    title: "All Modes & Online",
    description:
      "Octo Valley story mode, Inkopolis Plaza, Battle Dojo, and v288 online multiplayer via SplatPcServer (plus offline play and F4 friends).",
  },
  {
    badge: "PC CONTROLS",
    title: "Mouse, Gyro & 60 FPS",
    description:
      "Direct mouse aiming, keyboard or SDL3 controller with gyro, VRR (G-Sync / FreeSync), and smooth 60 FPS gameplay on Vulkan 1.3.",
  },
  {
    badge: "MODDING",
    title: "Mods & Plugins",
    description:
      "Layer custom resource mods in SplatPC Builder without touching your original files, or build native C/C++ plugins with SplatPortModSdk.",
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: WorkflowStep[] = [
  {
    step: "1",
    title: "Your Wii U Dump",
    description:
      "Select your own legal Splatoon files (and optional v288 update or mods).",
  },
  {
    step: "2",
    title: "SplatPC Builder",
    description:
      "Statically recompiles Gambit.rpx locally into native C++20 + Vulkan 1.3.",
  },
  {
    step: "3",
    title: "Play Native",
    description:
      "Run Splatoon.exe / Splatoon directly on PC. Press Esc anytime for settings.",
  },
];
