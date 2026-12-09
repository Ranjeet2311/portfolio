import { Icon } from "./ui/Icon";
import Link from "next/link";
import styles from "./Footer.module.scss";

export type FooterProps = {
  year: number;
};

export function Footer({ year }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <Icon name="code" />
        ranjeet<em>.dev</em> / © {year} / Built with intention
      </div>
      <div className={styles.right}>
        <Link href="/services">Services</Link>
        <a href="https://github.com/ranjeet2311" rel="noopener" target="_blank">
          <Icon name="brand-github" />
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/ranjeet-dev/" rel="noopener" target="_blank">
          <Icon name="brand-linkedin" />
          LinkedIn
        </a>
        <a href="mailto:ranjeetkumar2311@gmail.com">
          <Icon name="mail" />
          Contact
        </a>
      </div>
    </footer>
  );
}
