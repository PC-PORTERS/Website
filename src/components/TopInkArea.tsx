"use client";

import { useCallback, useRef, useState } from "react";
import { SketchImage } from "./SketchImage";

interface SpawnedSplash {
  id: number;
  file: string;
  x: number;
  y: number;
  size: number;
  rotate: number;
}

interface TopInkAreaProps {
  files: string[];
  children: React.ReactNode;
}

const MAX_SPLASHES = 24;

export function TopInkArea({ files, children }: TopInkAreaProps) {
  const [splashes, setSplashes] = useState<SpawnedSplash[]>([]);
  const nextId = useRef(0);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (files.length === 0) return;

      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) return;

      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const file = files[Math.floor(Math.random() * files.length)];
      const size = Math.round(150 + Math.random() * 100);
      const rotate = Math.round(Math.random() * 360);
      const id = ++nextId.current;

      setSplashes((prev) => [
        ...prev.slice(-(MAX_SPLASHES - 1)),
        { id, file, x, y, size, rotate },
      ]);
    },
    [files],
  );

  return (
    <div onClick={handleClick} className="relative">
      {/* Click-spawned random ink splashes behind hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-x-clip"
      >
        {splashes.map((splash) => (
          <div
            key={splash.id}
            className="absolute opacity-20 dark:opacity-25"
            style={{
              left: splash.x,
              top: splash.y,
              width: splash.size,
              height: splash.size,
              transform: `translate(-50%, -50%) rotate(${splash.rotate}deg)`,
            }}
          >
            <div className="ink-pop h-full w-full">
              <SketchImage
                src={`/assets/InkSplash/${splash.file}`}
                alt=""
                width={splash.size}
                height={splash.size}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
