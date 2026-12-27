import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "tv-ticker-tape": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        symbols: string;
        "item-size"?: "compact" | "normal";
        "hide-chart"?: "";
        theme?: "dark" | "light";
        transparent?: "";
      };
    }
  }
}
