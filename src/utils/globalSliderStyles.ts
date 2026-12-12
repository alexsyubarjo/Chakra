import type { ColorMode } from "@chakra-ui/react";

export const globalSliderStyles = (colorMode: ColorMode): string => {
  const isLight = colorMode === "light";
  const ink = isLight ? "#1a1917" : "#e6e3da";
  const paper = isLight ? "#f2f0e9" : "#0f0f0e";
  const rule = isLight ? "#d6d2c6" : "#2c2b27";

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
        background-color: ${paper};
        border: 1px solid ${rule};
        padding: 0.4rem;
        border-radius: 0;
        color: ${ink};
      }

      .swiper-button-prev:hover,
      .swiper-button-next:hover {
        background-color: ${ink};
        color: ${paper};
      }

      .swiper-button-next {
        right: calc(50% - 3rem);
      }

      .swiper-button-prev {
        left: calc(50% - 3rem);
      }
    `;
};
