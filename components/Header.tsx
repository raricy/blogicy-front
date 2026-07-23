import Link from "next/link";

export default function Header() {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
      <Link href="/">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Artyom Saakyants
        </h1>
      </Link>
      <nav className="text-lg text-zinc-700 dark:text-zinc-300">
        <Link
          href="/"
          className="transition hover:text-zinc-950 dark:hover:text-white text-xl"
        >
          home/
        </Link>
        <Link
          href="/companies"
          className="transition hover:text-zinc-950 dark:hover:text-white text-xl"
        >
          companies/
        </Link>
        <Link
          href="/etc"
          className="transition hover:text-zinc-950 dark:hover:text-white text-xl"
        >
          etc/
        </Link>
      </nav>
    </header>
  );
}
