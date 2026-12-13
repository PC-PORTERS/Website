import { getInkSplashFiles } from "@/lib/inkSplashes";
import { SketchImage } from "./SketchImage";

interface SplashSlot {
  top: string;
  left?: string;
  right?: string;
  size: number;
  rotate: string;
}

const BACKDROP_SLOTS: SplashSlot[] = [
  { top: "6%", left: "-3%", size: 280, rotate: "-14deg" },
  { top: "18%", right: "-4%", size: 320, rotate: "18deg" },
  { top: "46%", left: "-5%", size: 260, rotate: "24deg" },
  { top: "64%", right: "-3%", size: 300, rotate: "-20deg" },
  { top: "84%", left: "6%", size: 240, rotate: "10deg" },
];

export function InkSplashBackdrop() {
  const files = getInkSplashFiles();
  if (files.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {BACKDROP_SLOTS.map((slot, index) => {
        const file = files[index % files.length];
        return (
          <div
            key={`${file}-${index}`}
            className="absolute opacity-[0.07] dark:opacity-[0.09]"
            style={{
              top: slot.top,
              left: slot.left,
              right: slot.right,
              width: slot.size,
              height: slot.size,
              transform: `rotate(${slot.rotate})`,
            }}
          >
            <SketchImage
              src={`/assets/InkSplash/${file}`}
              alt=""
              width={slot.size}
              height={slot.size}
              className="h-full w-full object-contain"
            />
          </div>
        );
      })}
    </div>
  );
}
