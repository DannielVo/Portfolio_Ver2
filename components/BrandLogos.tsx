"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, Terminal } from "lucide-react";

interface SkillBrandLogoProps {
  logoKey: string;
  logoUrl?: string;
}

const DARK_MONOCHROME_LOGOS = new Set([
  "nextjs",
  "expressjs",
  "github",
  "bash",
]);

export function SkillBrandLogo({ logoKey, logoUrl }: SkillBrandLogoProps) {
  if (logoKey === "spec") {
    return <Compass className="w-5 h-5 text-primary" aria-hidden="true" />;
  }

  return (
    <SkillLogoImage key={logoUrl ?? ""} logoKey={logoKey} logoUrl={logoUrl} />
  );
}

function SkillLogoImage({ logoKey, logoUrl }: SkillBrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const src = logoUrl?.trim();

  const isSupportedSource =
    src?.startsWith("https://") ||
    (src?.startsWith("/") && !src.startsWith("//"));

  if (!src || !isSupportedSource || failed) {
    return <Terminal className="w-5 h-5 text-primary" aria-hidden="true" />;
  }

  const colorClass = DARK_MONOCHROME_LOGOS.has(logoKey)
    ? "brightness-0 invert"
    : "";

  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={20}
      height={20}
      unoptimized
      className={["block w-5 h-5 shrink-0 object-contain", colorClass].join(
        " ",
      )}
      onError={() => setFailed(true)}
    />
  );
}

export function GitHubBrandMark({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <svg
      className={`${className} fill-current`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function LinkedInBrandMark({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      className={`${className} fill-current`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
