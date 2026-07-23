import Link from "next/link";
import { getAllProjects, Project } from "../../../lib/getProject";

export default async function EtcPage() {
  const projects: Project[] = (await getAllProjects()) || [];

  return (
    <main className="flex flex-1 flex-col items-start gap-8 py-8 sm:py-10">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
        Et cetera
      </h1>

      <div className="w-full overflow-hidden border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <table className="w-full border-collapse text-left text-sm sm:text-base">
          <thead className="bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            <tr>
              <th className="px-6 py-4 font-semibold">Title</th>
              <th className="px-6 py-4 font-semibold">Dates</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr
                key={p.slug}
                className="border-t border-zinc-200/80 dark:border-zinc-800"
              >
                <td className="px-6 py-4">
                  <Link
                    href={`/etc/${p.slug}`}
                    className="text-base font-semibold text-zinc-900 hover:text-zinc-700 dark:text-zinc-100 dark:hover:text-white"
                  >
                    {p.title}
                  </Link>
                </td>
                <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">
                  {p.joinedAt || ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
