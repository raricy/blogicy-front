"use client";

import { useId, useState, type ReactNode } from "react";
import { PortfolioIcon } from "../components/PortfolioIcons";
import styles from "./portfolio.module.css";

const additionalTechnologies = [
  ["JavaScript", "javascript"],
  ["Express.js", "server"],
  ["GraphQL", "graphql"],
  ["WebSocket", "connection"],
  ["BullMQ", "queue"],
  ["Swagger", "file"],
  ["OAuth", "key"],
  ["MySQL", "database"],
  ["MongoDB", "leaf"],
  ["TypeORM", "layers"],
  ["Sequelize", "layers"],
  ["Firebase", "flame"],
  ["Supabase", "bolt"],
  ["React", "atom"],
  ["Next.js", "next"],
  ["HTML", "code"],
  ["CSS", "layers"],
  ["Docker Compose", "docker"],
  ["Kubernetes", "cluster"],
  ["GitLab CI/CD", "workflow"],
  ["GitHub Actions", "workflow"],
  ["Linux", "terminal"],
  ["AWS", "cloud"],
  ["Ansible", "terminal"],
  ["Git", "branch"],
  ["GitLab", "gitlab"],
  ["GitHub", "github"],
  ["Grafana", "chart"],
  ["Prometheus", "flame"],
  ["Puppeteer", "monitor"],
] as const;

export default function Skills({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const additionalId = useId();

  return (
    <div className={styles.skillGroup}>
      <ul className={styles.skills} aria-label="Core skills">
        {children}
        <li className={styles.skillAction}>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={additionalId}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded ? "Less" : "More"} <PortfolioIcon name="down" />
          </button>
        </li>
      </ul>
      <div
        id={additionalId}
        className={styles.skillReveal}
        data-expanded={expanded}
        inert={!expanded}
      >
        <div className={styles.skillRevealBody}>
          <ul className={styles.skills} aria-label="Additional technologies">
            {additionalTechnologies.map(([label, icon]) => (
              <li key={label}>
                <PortfolioIcon name={icon} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
