import fs from "fs/promises";
import path from "path";

export type Company = {
  title: string;
  slug: string;
  joinedAt: string;
  leftAt: string;
  compiled: string;
};

const DATA_PATH = path.join(process.cwd(), "public", "companies.json");

export async function getAllCompanies(): Promise<Company[]> {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw) as Company[];
}

export async function getCompany(slug: string): Promise<Company | null> {
  const companies = await getAllCompanies();
  return companies.find((c) => c.slug === slug) ?? null;
}

export default getCompany;
