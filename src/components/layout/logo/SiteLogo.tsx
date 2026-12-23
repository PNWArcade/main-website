import Image from "next/image"
import { cn } from "@/lib/utils"

interface SiteLogoProps {
  /** "dark" ink for light backgrounds, "light" ink for dark backgrounds. */
  tone: "dark" | "light"
  priority?: boolean
  className?: string
}

// arcade.png has black lettering on a transparent background, so it disappears
// on the dark hero and footer. arcade-light.png is the same mark with white
// lettering. Height comes from className; width follows the 211x141 aspect.
export function SiteLogo({ tone, priority = false, className }: SiteLogoProps) {
  return (
    <Image
      src={tone === "light" ? "/arcade-light.png" : "/arcade.png"}
      alt="ARCADE PNW"
      width={211}
      height={141}
      priority={priority}
      className={cn("w-auto", className)}
    />
  )
}
