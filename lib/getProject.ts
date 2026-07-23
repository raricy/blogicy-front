import fs from "fs/promises";
import path from "path";

export type Project = {
  title: string;
  slug: string;
  joinedAt: string;
  previewImg: string;
  slides: { id: number; src: string; alt: string }[];
  description: string;
};

const DATA_PATH = path.join(process.cwd(), "public", "projects.json");

export async function getAllProjects(): Promise<Project[]> {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw) as Project[];
}

export async function getProject(slug: string): Promise<Project | null> {
  const projects = await getAllProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export default getProject;
