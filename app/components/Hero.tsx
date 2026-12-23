import type { StatItem } from "../types/portfolio";
import { Icon } from "./ui/Icon";
import { CvSelect } from "./CvSelect";
import styles from "./Hero.module.scss";

export type HeroProps = {
  stats: StatItem[];
};

export function Hero({ stats }: HeroProps) {
  return (
    <section className={`${styles.hero}`} id="hero">
      <div className={styles.left}>
        <div>
          <div className={styles.available}>
            <span className={styles.availableDot} />
            Open to work / EU
          </div>
          <div className={styles.tag}>
            Senior Frontend & Full-Stack Engineer
          </div>
          <h1 className={styles.heading}>
            Crafting web apps that <br /> <i>scale</i> and <i>last</i>
          </h1>
          <p className={styles.bio}>
            Full-stack engineer based in Ljubljana, with 10+ years turning
            complex requirements into working software. I bring architecture,
            hands-on development, and production ownership together to solve
            engineering challenges and build applications people can rely on.
          </p>
        </div>

        <div>
          {/* <div className={styles.stats}>
            {stats.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <Icon name={stat.icon} />
                <div className={styles.statValue}>
                  {stat.value}
                  {stat.suffix ? <sup>{stat.suffix}</sup> : null}
                </div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div> */}
          <div className={styles.buttons}>
            <a className="button primaryButton" href="#projects">
              <Icon name="arrow-right" />
              View my work
            </a>
            <a className="button ghostButton" href="#contact">
              <Icon name="mail" />
              Get in touch
            </a>
            <CvSelect />
            {/* <details className="dropdown">
              <summary className="btn m-1">Download CV</summary>
              <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                <li>
                  <a
                    className="button ghostButton"
                    href="/ranjeet_kr_FE.pdf"
                    download
                  >
                    <Icon name="download" />
                    Frontend CV
                  </a>
                </li>
                <li>
                  <a
                    className="button ghostButton"
                    href="/ranjeet_kr_FS.pdf"
                    download
                  >
                    <Icon name="download" />
                    Full stack CV
                  </a>
                </li>
              </ul>
            </details> */}
            {/* <a
              className="button ghostButton"
              href="/ranjeet_kr_FE.pdf"
              download
            >
              <Icon name="download" />
              Download CV
            </a> */}
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.terminal}>
          <div className={styles.termBar}>
            <span className={`${styles.termDot} ${styles.red}`} />
            <span className={`${styles.termDot} ${styles.yellow}`} />
            <span className={`${styles.termDot} ${styles.green}`} />
            <span className={styles.termTitle}>ranjeet ~ zsh</span>
          </div>
          <div className={styles.termBody}>
            {/* <div className={styles.comment}>
              // Senior Frontend & Full-Stack Engineer
            </div> */}
            <div className={styles.codeBlock}>
              <div>
                <span className={styles.keyword}>const</span>{" "}
                <span className={styles.white}>profile</span> = {"{"}
              </div>
              <div className={styles.codeProperties}>
                <div>
                  <span className={styles.keyword}>name</span>:{" "}
                  <span className={styles.string}>"Ranjeet Kumar"</span>,
                </div>
                <div>
                  <span className={styles.keyword}>role</span>:{" "}
                  <span className={styles.string}>
                    "Senior Frontend & Full-Stack Engineer"
                  </span>
                  ,
                </div>
                <div>
                  <span className={styles.keyword}>location</span>:{" "}
                  <span className={styles.string}>"Ljubljana, Slovenia"</span>,
                </div>
                <div>
                  <span className={styles.keyword}>experience</span>:{" "}
                  <span className={styles.number}>10</span>,{" "}
                  <span className={styles.comment}>// years</span>
                </div>
                <div>
                  <span className={styles.keyword}>stack</span>: [
                </div>
                <div className={styles.stackItems}>
                  {[
                    "React",
                    "Next.js",
                    "TypeScript",
                    "Angular",
                    "Vue",
                    "Node.js",
                    "Express",
                    "Docker",
                    "MongoDB",
                    "SQL",
                    "CI/CD",
                  ].map((technology, index, technologies) => (
                    <span className={styles.stackItem} key={technology}>
                      <span className={styles.string}>"{technology}"</span>
                      {index < technologies.length - 1 ? "," : ""}
                    </span>
                  ))}
                </div>
                <div>],</div>
                <div>
                  <span className={styles.keyword}>openToWork</span>:{" "}
                  <span className={styles.boolean}>true</span>
                </div>
              </div>
              <div>{"};"}</div>
            </div>
            <div>
              <span className={styles.prompt} aria-hidden="true">
                &#x276F;
              </span>{" "}
              <span className={styles.string}>Ready to ship.</span>
              <span className={styles.cursor} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className={styles.location}>
          <Icon name="map-pin" />
          <span>
            Ljubljana, Slovenia / available across <b>Europe</b>
          </span>
        </div>
      </div>
    </section>
  );
}
