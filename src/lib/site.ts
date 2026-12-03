import type { Metadata } from "next";

export const siteOrigin = "https://www.fynx.com.au";

export const pages = {
  "/": {
    title: "Prefab and Modular Construction Finance Australia | FYNX",
    description:
      "Specialist finance for prefab and modular construction. Milestone-based funding that follows the build from factory floor to finished home across Australia.",
  },
  "/prefab-home-finance": {
    title: "Prefab & Modular Home Finance",
    description:
      "Finance your prefab or modular home with a specialist who understands off-site construction. Progress funding during manufacture, accredited partners, digital process. Australia-wide.",
    socialTitle: "Prefab & Modular Home Finance | FYNX",
    socialDescription:
      "Specialist finance for prefab and modular homes across Australia. Off-site milestone funding from factory to completion.",
  },
  "/developer-finance": {
    title: "Developer Construction Finance",
    description:
      "Specialist construction finance for modular and prefab residential developments. Modular-aware underwriting, flexible capital structures, factory-aligned milestones. Australia-wide.",
    socialTitle: "Developer Construction Finance | FYNX",
    socialDescription:
      "Capital for modular residential projects. Senior debt, mezzanine, and structured finance for developers building with modern methods.",
  },
  "/how-it-works": {
    title: "How It Works",
    description:
      "How FYNX finances prefab and modular construction. Off-site milestone funding, accredited manufacturers, digital tracking. A smarter process for modern builds.",
    socialTitle: "How It Works | FYNX",
    socialDescription:
      "Off-site milestone funding, accredited manufacturers, and digital tracking. A finance process designed for modular construction.",
  },
  "/about": {
    title: "About",
    description:
      "FYNX is a specialist finance platform for prefab and modular construction. Sydney-based, Australia-wide. Independent, focused, and built for modern building methods.",
    socialTitle: "About FYNX | Modern Construction Finance",
    socialDescription:
      "Specialist finance platform for prefab and modular construction. Sydney-based, Australia-wide. Independent and purpose-built.",
  },
  "/faq": {
    title: "Frequently Asked Questions",
    description:
      "Common questions about prefab home finance, modular construction loans, developer finance, and how FYNX works. Clear answers from specialists.",
    socialTitle: "FAQ | FYNX Modern Construction Finance",
    socialDescription:
      "Common questions about prefab home finance, modular construction loans, developer finance, and how FYNX works.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Talk to a FYNX specialist about financing your prefab home, modular construction project, or development. No obligation enquiry. Australia-wide.",
    socialTitle: "Contact FYNX | Talk to a Specialist",
    socialDescription:
      "Talk to a FYNX specialist about financing your prefab home or modular construction project. No obligation. Australia-wide.",
  },
};

export type PagePath = keyof typeof pages;

const shareImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "FYNX logo with the words Modern Construction Finance",
};

export function pageMetadata(path: PagePath): Metadata {
  const page = pages[path];
  const title = "socialTitle" in page ? page.socialTitle : page.title;
  const description = "socialDescription" in page ? page.socialDescription : page.description;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AU",
      siteName: "FYNX",
      url: path,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
