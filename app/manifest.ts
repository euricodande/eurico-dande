import type { MetadataRoute } from "next";
import { assets } from "@/assets/assets";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Eurico Dande Portfolio",
        short_name: "Eurico",
        description:
            "Personal portfolio of Eurico Dande, a software developer focused on web, mobile, software design, and UI/UX.",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#000000",
        icons: [
            {
                src: assets.logo_dark.src,
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: assets.logo.src,
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}