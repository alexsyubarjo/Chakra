import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { NextFont } from "next/dist/compiled/@next/font";
import type { Font } from "@/types";

export const spaceGrotesk: NextFont = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const jetbrainsMono: NextFont = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

export const fonts: Font = {
  body: spaceGrotesk.style.fontFamily,
  heading: spaceGrotesk.style.fontFamily,
  mono: jetbrainsMono.style.fontFamily,
};
