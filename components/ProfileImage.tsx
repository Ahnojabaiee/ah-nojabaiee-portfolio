"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { useApp } from "./Providers";

interface ProfileImageProps {
  alt: string;
  /** classes for the <img> itself (size / object-fit) */
  className?: string;
  /** classes for the wrapper (rounding, border, sizes) */
  wrapperClassName?: string;
  fallback: React.ReactNode;
}

/**
 * The portrait follows the selected editor theme: there is one pre-graded version of the
 * same photo per theme (face, skin and every element untouched - only the HUD/neon colors change),
 * cross-faded when the theme switches.
 */
export function ProfileImage({ alt, className = "", wrapperClassName = "", fallback }: ProfileImageProps) {
  const { theme } = useApp();
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const themed = siteConfig.media.profileByTheme[theme];
  const src = failed[themed] ? siteConfig.media.profileImage : themed;

  if (!src || failed[src]) {
    return <>{fallback}</>;
  }

  return (
    <span className={`photo-frame ${wrapperClassName}`}>
      {/* key forces a fresh <img> so the CSS fade-in replays on every theme change */}
      <img
        key={src}
        src={src}
        alt={alt}
        onError={() => setFailed((f) => ({ ...f, [src]: true }))}
        className={`photo-img ${className}`}
      />
    </span>
  );
}
