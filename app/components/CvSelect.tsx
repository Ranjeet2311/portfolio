import { Icon } from "./ui/Icon";
import styles from "./Hero.module.scss";

export function CvSelect() {
  return (
    <div className={styles.cvControl}>
      <Icon name="download" />
      <select
        aria-label="Download CV"
        defaultValue="Download CV"
        className={`button ghostButton ${styles.cvSelect}`}
      >
        <option hidden disabled value="Download CV">
          Download CV
        </option>
        <option>
          <a className="button ghostButton" href="/ranjeet_kr_FE.pdf" download>
            <Icon name="download" />
            Frontend CV
          </a>
        </option>
        <option>
          <a className="button ghostButton" href="/ranjeet_kr_FS.pdf" download>
            <Icon name="download" />
            Full stack CV
          </a>
        </option>
      </select>
    </div>
  );
}
