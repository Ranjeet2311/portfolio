import Image from "next/image";
import type { NavItem } from "../types/portfolio";
import { Icon } from "./ui/Icon";
import styles from "./Nav.module.scss";

export type NavProps = {
  items: NavItem[];
  activeId: string;
  isScrolled: boolean;
  theme: "forest" | "ocean";
  onThemeToggle: () => void;
};

export function Nav({
  items,
  activeId,
  isScrolled,
  theme,
  onThemeToggle,
}: NavProps) {
  return (
    <nav
      className={`${styles.nav} ${isScrolled ? styles.scrolled : ""}`}
      id="nav"
    >
      <a className={styles.logo} href="#hero">
        <span className={styles.logoPortrait}>
          <Image
            src="/images/new-logo.png"
            alt=""
            width={38}
            height={38}
            priority
            className={styles.logoImage}
          />
          <span className={styles.logoDot} />
        </span>
        <span>ranjeet.dev</span>
      </a>
      <div className={styles.links}>
        {items.map((item) => {
          const id = item.href.slice(1);
          return (
            <a
              className={`${styles.link} ${activeId === id ? styles.active : ""}`}
              href={item.href}
              key={item.href}
            >
              <Icon name={item.icon} />
              {item.label}
            </a>
          );
        })}
      </div>
      <div className={styles.actions}>
        <a
          className={styles.cta}
          href="mailto:ranjeetkumar2311@gmail.com?subject=Let's work together"
        >
          <Icon name="send" />
          Hire me
        </a>
        <button
          aria-label={`Switch to ${theme === "ocean" ? "Forest Green" : "Ocean Blue"} theme`}
          title={`Switch to ${theme === "ocean" ? "Forest Green" : "Ocean Blue"} theme`}
          className={styles.themeToggle}
          onClick={onThemeToggle}
          type="button"
        >
          <Icon name="sun" />
        </button>
      </div>
    </nav>
  );
}
