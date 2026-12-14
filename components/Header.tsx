import Link from "next/link";
import Disclosure from "./Disclosure";
import { contactLinks, PortfolioIcon } from "./PortfolioIcons";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="site-name">
        Artyom Saakyants
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#experience">Experience</Link>
        <Link href="/etc">Projects</Link>
        <Disclosure
          className="contact-disclosure"
          label={
            <>
              Contact <PortfolioIcon name="down" />
            </>
          }
        >
          <div className="contact-reveal">
            <svg className="goo-filter" aria-hidden="true" width="0" height="0">
              <defs>
                <filter
                  id="contact-goo"
                  x="-25%"
                  y="-70%"
                  width="150%"
                  height="240%"
                >
                  <feGaussianBlur in="SourceGraphic" stdDeviation="7" />
                  <feColorMatrix
                    type="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8"
                  />
                </filter>
              </defs>
            </svg>
            <div className="contact-goo" aria-hidden="true">
              {contactLinks.map(({ icon }) => (
                <span key={icon} />
              ))}
            </div>
            <ul>
              {contactLinks.map(({ icon, href, label }) => (
                <li key={icon}>
                  <a href={href} aria-label={label} title={label}>
                    <PortfolioIcon name={icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Disclosure>
      </nav>
    </header>
  );
}
