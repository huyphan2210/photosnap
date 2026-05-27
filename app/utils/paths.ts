enum PATHS {
  home = "/",
  stories = "/stories",
  features = "/features",
  pricing = "/pricing",
}

export const INTERNAL_PAGES = [
  { name: "STORIES", path: PATHS.stories },
  { name: "FEATURES", path: PATHS.features },
  { name: "PRICING", path: PATHS.pricing },
];

export interface SocialLink {
  href: string;
  hoverGradientColor1: string;
  hoverGradientColor2: string;
  type: "linkedin" | "github" | "frontend-mentor" | "website";
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    type: "website",
    href: "https://huy-phan-minimalist-portfolio.vercel.app/",
    hoverGradientColor1: "#C6A15B",
    hoverGradientColor2: "#F4E1B5",
  },
  {
    type: "linkedin",
    href: "https://www.linkedin.com/in/huy-phan-7924aa25a/",
    hoverGradientColor1: "#0A66C2",
    hoverGradientColor2: "#33A1FF",
  },
  {
    type: "github",
    href: "https://github.com/huyphan2210",
    hoverGradientColor1: "#6E5494",
    hoverGradientColor2: "#C084FC",
  },
  {
    type: "frontend-mentor",
    href: "https://www.frontendmentor.io/profile/huyphan2210",
    hoverGradientColor1: "#3F54A3",
    hoverGradientColor2: "#6C8CFF",
  },
];

export default PATHS;
