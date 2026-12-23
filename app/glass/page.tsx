import type { Metadata } from "next";
import { GlassShell } from "./glass-shell";

export const metadata: Metadata = {
  title: "Optical Glass Edition | Ravindra Yadav",
  description:
    "Interactive Glassmorphism edition of Ravindra Yadav's engineering portfolio featuring refractive caustic surfaces, stress-fracture reveal mechanics, and system architecture blueprints.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function GlassPortfolioPage() {
  return <GlassShell />;
}
