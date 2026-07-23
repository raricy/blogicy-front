import Link from "next/link";
import "./styles.css";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-start justify-start py-8 sm:py-10">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Hello!</h1>
        <p className="text-zinc-900 dark:text-zinc-100">
          I&apos;m a backend engineer and a frontend developer. I love to build
          things and learn new technologies.
        </p>
        <p>
          I&apos;ve worked on various projects, from small personal projects to
          large-scale applications. I&apos;m always looking for new challenges
          and opportunities to grow as a developer.
        </p>
        <div className="space-y-2">
          <p>
            Check out some of my{" "}
            <Link href="/projects" className="font-medium">
              projects
            </Link>{" "}
            or get in touch with me on:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>
              <a href="https://www.linkedin.com/in/artyom-saakyants/">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://www.github.com/raricy">GitHub</a>
            </li>
            <li>
              <a href="https://t.me/raricy">Telegram</a>
            </li>
            <li>
              <a href="mailto:ddog6081@gmail.com">Email</a>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
