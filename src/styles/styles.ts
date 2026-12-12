import type { Styles } from "@/types";

export const styles: Styles = {
  global: (props: { colorMode: string }) => ({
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
      background: props.colorMode === "dark" ? "#e8a23b" : "#a35c00",
      color: props.colorMode === "dark" ? "#0f0f0e" : "#f2f0e9",
    },
    body: {
      backgroundColor: "background",
      color: "text",
      fontSize: "15px",
      lineHeight: 1.6,
      transition: "background-color 200ms",
    },
  }),
};
