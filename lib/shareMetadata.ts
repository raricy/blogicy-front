import type { Metadata } from "next";
import { getCompany } from "./getCompany";
import { getProject } from "./getProject";

const author = "Artyom Saakyants";
export const shareImageSize = { width: 1200, height: 630 };

type SharePage = {
  path: string;
  title: string;
  description: string;
  label: string;
};

const indexes = {
  home: {
    path: "/",
    title: "Artyom Saakyants | Backend Engineer",
    description:
      "Explore Artyom Saakyants’s work on backend APIs, databases, and production infrastructure.",
    label: "Engineering portfolio",
  },
  projects: {
    path: "/etc",
    title: "Projects | Artyom Saakyants",
    description:
      "Explore hackathon projects covering city parking, urban infrastructure, and real-estate workflows.",
    label: "Engineering portfolio",
  },
  experience: {
    path: "/companies",
    title: "Work Experience | Artyom Saakyants",
    description:
      "Explore backend and full-stack engineering case studies, from publishing performance to route APIs.",
    label: "Engineering portfolio",
  },
} satisfies Record<string, SharePage>;

const companyDescriptions: ReadonlyMap<string, string> = new Map([
  [
    "news-media-holding",
    "How query and index optimization reduced PostgreSQL load by approximately 60% on a digital publishing platform.",
  ],
  [
    "flown",
    "Building route-management services for 50,000+ users and real-time messaging for road travelers.",
  ],
  [
    "freelance",
    "Building a full-stack crypto profit-sharing platform supporting 50+ linked exchange accounts.",
  ],
  [
    "k-digital",
    "Automating business workflows with Telegram bots and third-party API integrations.",
  ],
]);

const projectDescriptions: ReadonlyMap<string, string> = new Map([
  [
    "hackathon-smart-city-2",
    "A central hub for city parking services, awarded second place at the November 2022 Smart City hackathon.",
  ],
  [
    "hackathon-construction",
    "A platform for property reservations and deal tracking, awarded second place at the Construction hackathon.",
  ],
  [
    "hackathon-smart-city-1",
    "A platform for tracking urban infrastructure projects, awarded third place at the April 2022 Smart City hackathon.",
  ],
]);

export async function getSharePage(
  parts: string[],
): Promise<SharePage | undefined> {
  const [kind, slug] = parts;
  if (
    parts.length === 1 &&
    (kind === "home" || kind === "projects" || kind === "experience")
  ) {
    return indexes[kind];
  }
  if (parts.length !== 2 || !slug) return;

  if (kind === "work") {
    const company = await getCompany(slug);
    if (!company) return;
    return {
      path: `/companies/${encodeURIComponent(slug)}`,
      title: `${company.title} (${company.joinedAt}) | ${author}`,
      description:
        companyDescriptions.get(slug) ??
        `Artyom Saakyants’s engineering work at ${company.title}.`,
      label: "Work case study",
    };
  }

  if (kind === "project") {
    const project = await getProject(slug);
    if (!project) return;
    return {
      path: `/etc/${encodeURIComponent(slug)}`,
      title: `${project.title} (${project.joinedAt}) | ${author}`,
      description:
        projectDescriptions.get(slug) ??
        `Read about ${project.title}, a project in Artyom Saakyants’s portfolio.`,
      label: "Project case study",
    };
  }
}

export function shareMetadata(parts: string[], page: SharePage): Metadata {
  const { path, title, description } = page;
  const image = {
    url: `/share/${parts.map(encodeURIComponent).join("/")}`,
    alt: `${title} — ${page.label}`,
    ...shareImageSize,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: author,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function indexMetadata(kind: keyof typeof indexes): Metadata {
  return shareMetadata([kind], indexes[kind]);
}
