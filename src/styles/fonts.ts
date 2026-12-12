import { IBM_Plex_Mono } from "next/font/google";
import type { NextFont } from "next/dist/compiled/@next/font";
import type { Font } from "@/types";

export const plexMono: NextFont = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const fonts: Font = {
  body: plexMono.style.fontFamily,
  heading: plexMono.style.fontFamily,
  mono: plexMono.style.fontFamily,
};
