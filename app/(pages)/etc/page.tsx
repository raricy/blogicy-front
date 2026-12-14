import Image from "next/image";
import Link from "next/link";
import { PortfolioIcon } from "../../../components/PortfolioIcons";
import { getAllProjects } from "../../../lib/getProject";
import { indexMetadata } from "../../../lib/shareMetadata";
import styles from "./projects.module.css";

export const metadata = indexMetadata("projects");

const projectNotes: Record<string, { summary: string; result: string }> = {
  "hackathon-smart-city-2": {
    summary:
      "A single place for drivers to find parking and access related city services.",
    result: "2nd place",
  },
  "hackathon-construction": {
    summary:
      "A shared workspace for developers and real estate agencies to reserve properties and track deals through the sales process.",
    result: "2nd place",
  },
  "hackathon-smart-city-1": {
    summary:
      "A platform that brings progress, resource allocation, and risks for city infrastructure projects into one view.",
    result: "3rd place",
  },
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <div className={styles.intro}>
        <h1>Projects</h1>
        <p>Hackathon projects in urban infrastructure and real estate.</p>
      </div>

      {projects.length === 0 && <p>No projects available yet.</p>}
      <ol className={styles.collection}>
        {projects.map((project) => {
          const notes = projectNotes[project.slug];
          const isParking = project.slug === "hackathon-smart-city-2";
          const preview =
            project.slug === "hackathon-construction"
              ? {
                  src: "/kestate/slide5.png",
                  alt: "Presentation slide showing the meeting scheduling module.",
                }
              : project.slides[0];

          return (
            <li key={project.slug}>
              <article className={styles.project}>
                <div className={styles.copy}>
                  <div className={styles.meta}>
                    <span>{project.joinedAt}</span>
                    {notes && (
                      <span className={styles.result}>{notes.result}</span>
                    )}
                  </div>
                  <h2>{project.title}</h2>
                  {notes && <p>{notes.summary}</p>}
                  <Link
                    className={styles.caseLink}
                    href={`/etc/${project.slug}`}
                  >
                    View project
                    <span className="sr-only">
                      {" "}
                      {project.title}, {project.joinedAt}
                    </span>
                    <PortfolioIcon name="chevron" />
                  </Link>
                </div>

                {isParking ? (
                  <div className={styles.parking}>
                    <div className={styles.phone}>
                      <Image
                        src="/hacktwo/parking.png"
                        alt="Parking app showing a map of available parking."
                        fill
                        sizes="160px"
                      />
                    </div>
                    <div className={styles.phone}>
                      <Image
                        src="/hacktwo/stats.png"
                        alt="Parking app showing driver statistics."
                        fill
                        sizes="160px"
                      />
                    </div>
                  </div>
                ) : (
                  preview && (
                    <div className={styles.slide}>
                      <Image
                        src={preview.src}
                        alt={preview.alt}
                        fill
                        sizes="(max-width: 700px) 90vw, 600px"
                      />
                    </div>
                  )
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
