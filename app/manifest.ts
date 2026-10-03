import type { MetadataRoute } from "next";
import { APP_CONFIG } from "@/config/app";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_CONFIG.appName,
    short_name: "Milk Management",
    description: "Clearer records for local milk distributors.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffbf5",
    theme_color: "#fffbf5",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
