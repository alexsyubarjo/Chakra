import type { ColorMode } from "@chakra-ui/react";

export const globalSliderStyles = (colorMode: ColorMode): string => {
  const isLight = colorMode === "light";

  return `
      .swiper-button-prev::after,
      .swiper-button-next::after {
        content: "";
      }

      .swiper-button-prev,
      .swiper-button-next {
        top: initial;
        bottom: 0;
        width: initial;
        height: initial;
        background-color: ${isLight ? "rgba(255,255,255,0.7)" : "rgba(17,20,40,0.6)"};
        backdrop-filter: blur(12px);
        border: 1px solid ${isLight ? "rgba(124,58,237,0.35)" : "rgba(167,139,250,0.35)"};
        padding: 0.5rem;
        border-radius: 999px;
        color: ${isLight ? "#7c3aed" : "#22d3ee"};
        transition: all 300ms;
      }

      .swiper-button-prev:hover,
      .swiper-button-next:hover {
        box-shadow: 0 0 24px ${isLight ? "rgba(124,58,237,0.4)" : "rgba(34,211,238,0.45)"};
      }

      .swiper-button-next {
        right: calc(50% - 3rem);
      }

      .swiper-button-prev {
        left: calc(50% - 3rem);
      }

      .swiper-pagination-bullet-active {
        background: ${isLight ? "#7c3aed" : "#22d3ee"} !important;
      }
    `;
};
