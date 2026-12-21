import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Golden Fleece Friedrichshain",
    short_name: "Golden Fleece",
    start_url: "/de",
    display: "browser",
    background_color: "#f3ede2",
    theme_color: "#f3ede2",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
