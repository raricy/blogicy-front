import Image from "next/image";
import Link from "next/link";
import InitialLoadBar from "../components/InitialLoadBar";
import { contactLinks, PortfolioIcon } from "../components/PortfolioIcons";
import { getAllCompanies } from "../lib/getCompany";
import Skills from "./Skills";
import styles from "./portfolio.module.css";

const skills = [
  ["Node.js", "node"],
  ["TypeScript", "typescript"],
  ["NestJS", "nest"],
  ["PostgreSQL", "postgres"],
  ["Redis", "redis"],
  ["RabbitMQ", "rabbit"],
  ["Docker", "docker"],
] as const;

const featured = [
  {
    slug: "news-media-holding",
    title: "Reduced PostgreSQL load by approximately 60%",
    detail:
      "Traced slow queries and redesigned indexes and execution plans for high-traffic publishing services.",
  },
  {
    slug: "freelance",
    title:
      "Built a full-stack crypto profit-sharing platform supporting 50+ linked exchange accounts.",
  },
  {
    slug: "flown",
    title: "Built route services supporting 50,000+ users",
    detail: "Developed route APIs and real-time messaging for road travelers.",
  },
  {
    slug: "k-digital",
    title: "Automated business workflows with Telegram bots",
    detail:
      "Connected bots to third-party APIs for customer communication and business processes.",
  },
];

export default async function Home() {
  const companies = await getAllCompanies();

  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <section className={styles.intro} aria-labelledby="role">
        <h1 id="role">Backend Engineer</h1>
        <p>
          I build and improve backend systems for high-traffic products, with a
          focus on API design, database performance, and reliable
          infrastructure.
        </p>
        <Skills>
          {skills.map(([label, icon]) => (
            <li key={label}>
              <PortfolioIcon name={icon} />
              {label}
            </li>
          ))}
        </Skills>
        <div className={styles.contacts}>
          {contactLinks.map(({ icon, label, href }) => (
            <a
              key={icon}
              className={icon === "linkedin" ? styles.primary : undefined}
              href={href}
            >
              <PortfolioIcon name={icon} />
              {icon === "linkedin" ? "Connect on LinkedIn" : label}
              <span className={styles.contactArrow}>
                <PortfolioIcon name="chevron" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="experience">
        <h2 className={styles.sectionTitle} id="experience">
          Experience
        </h2>
        <ul className={styles.timeline}>
          {featured.map(({ slug, title, detail }) => {
            const company = companies.find((entry) => entry.slug === slug);
            if (!company) return null;

            return (
              <li key={slug} className={styles.case}>
                <div className={styles.company}>
                  <Link href={`/companies/${slug}`}>{company.title}</Link>
                  <span>
                    {company.joinedAt} – {company.leftAt}
                  </span>
                </div>
                <div className={styles.story}>
                  <h3>{title}</h3>
                  {detail && <p>{detail}</p>}
                  <Link href={`/companies/${slug}`}>
                    Read case study{" "}
                    <span className="sr-only">at {company.title}</span>
                  </Link>
                </div>
                {slug === "news-media-holding" && (
                  <figure className={styles.evidence}>
                    <figcaption>Relative PostgreSQL load</figcaption>
                    <div className={styles.measure}>
                      <span>Before</span>
                      <div className={styles.track}>
                        <div className={styles.before} />
                      </div>
                      <strong>100%</strong>
                    </div>
                    <div className={styles.measure}>
                      <span>After</span>
                      <InitialLoadBar
                        className={styles.after}
                        trackClassName={styles.track}
                      />
                    </div>
                  </figure>
                )}
                {slug === "flown" && (
                  <Image
                    className={styles.phones}
                    src="/flown-route-chat.jpg"
                    alt="Concept illustration of two phones showing a camping route map and a group chat."
                    width={1050}
                    height={700}
                    sizes="(max-width: 760px) 90vw, 340px"
                  />
                )}
              </li>
            );
          })}
        </ul>
      </section>
      <Link className={styles.projects} href="/etc">
        Explore other projects
      </Link>
    </main>
  );
}
