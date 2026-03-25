import styles from "./profileSidebar.module.css";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoVideocamOutline } from "react-icons/io5";
import { CiCalendar } from "react-icons/ci";

export const ProfileSidebar = ({
  name,
  favoritesCount = 0,
  eventsCount = 0,
}) => {
  
  const initialLetter = name ? name.charAt(0).toUpperCase() : "?";

  return (
    <div className={styles.sidebar}>
      <div className={styles.avatar}>
        <span className={styles.avatarLetter}>{initialLetter}</span>
      </div>

      <div className={styles.slideText}>
        <h2 className={styles.name}>{name || "Բեռնվում է..."}</h2>
        <p className={styles.subtitle}>Հայկական պարերի սիրահար</p>
        <div className={styles.goldLine} />
      </div>

      <div className={styles.stats}>
        <div className={styles.statItem}>
          <div className={styles.iconBox}>
            <IoIosHeartEmpty />
          </div>
          <div className={styles.iconText}>
            <span>Սիրված պարեր</span>
            <span className={styles.value}>{favoritesCount}</span>
          </div>
        </div>

        <div className={styles.statItem}>
          <div className={styles.iconBox}>
            <IoVideocamOutline />
          </div>
          <div className={styles.iconText}>
            <span>Տեսանյութեր</span>
            <span className={styles.value}>0</span>
          </div>
        </div>

        <div className={styles.statItem}>
          <div className={styles.iconBox}>
            <CiCalendar />
          </div>
          <div className={styles.iconText}>
            <span>Միջոցառումներ</span>
            <span className={styles.value}>{eventsCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};