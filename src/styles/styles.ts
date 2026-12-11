import type { Styles } from "@/types";

export const styles: Styles = {
  global: (props: { colorMode: string }) => {
    const isDark = props.colorMode === "dark";
    const gridLine = isDark ? "rgba(167, 139, 250, 0.06)" : "rgba(124, 58, 237, 0.07)";

    return {
      "*": {
        margin: 0,
        padding: 0,
        boxSizing: "border-box",
        scrollBehavior: "smooth",
      },
      "::-webkit-scrollbar": {
        display: "none",
      },
      "::selection": {
        background: isDark ? "rgba(34, 211, 238, 0.35)" : "rgba(124, 58, 237, 0.25)",
      },
      body: {
        transition: "background-color 300ms",
        backgroundColor: "background",
        color: "text",
        // Fixed neon glow orbs + blockchain grid behind all content.
        backgroundAttachment: "fixed",
        backgroundImage: `
          radial-gradient(40rem 40rem at 10% 5%, ${isDark ? "rgba(124, 58, 237, 0.28)" : "rgba(124, 58, 237, 0.14)"}, transparent 60%),
          radial-gradient(35rem 35rem at 95% 30%, ${isDark ? "rgba(34, 211, 238, 0.18)" : "rgba(34, 211, 238, 0.14)"}, transparent 60%),
          radial-gradient(30rem 30rem at 50% 110%, ${isDark ? "rgba(244, 114, 182, 0.16)" : "rgba(244, 114, 182, 0.1)"}, transparent 60%),
          linear-gradient(${gridLine} 1px, transparent 1px),
          linear-gradient(90deg, ${gridLine} 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 100% 100%, 100% 100%, 3.5rem 3.5rem, 3.5rem 3.5rem",
      },
    };
  },
};
