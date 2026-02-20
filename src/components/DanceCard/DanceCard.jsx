import styles from "./danceCard.module.css";
import { TbBrandSpeedtest } from "react-icons/tb";
import { RxLightningBolt } from "react-icons/rx";
import { LuUsers } from "react-icons/lu";
import { IoFemaleOutline, IoMaleFemaleOutline } from "react-icons/io5";
import { IoIosMale } from "react-icons/io";
import { useNavigate } from "react-router-dom";

export const DanceCard = ({ dance }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/dances/${dance.id}`);
  };

  const difficultyMap = {
    Beginner: 1,
    Intermediate: 2,
    Advanced: 3,
  };

  const genderIcon = {
    "Ա.": <IoIosMale />,
    "Տ.": <IoFemaleOutline />,
    "Տ.Ա.": <IoMaleFemaleOutline />,
  };

  const difficultyLevel = difficultyMap[dance.difficulty] || 1;
  const speedLevel = parseInt(dance.speed) || 1;

  return (
    <div
      className={styles.danceCard}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <div className={styles.patternOverlay} />
      <div className={styles.imageWrapper}>
        <img
          src={Array.isArray(dance.images) ? dance.images[0] : dance.images}
          alt={dance.name}
          className={styles.danceImage}
        />
        <div className={styles.imageGradient} />
      </div>
      <div className={styles.cardContent}>
        <div className={styles.danceNameBox}>
          <h3 className={styles.danceName}>{dance.name}</h3>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.regionTag}>
            {dance.region ? dance.region.split(",")[0] : ""}
          </span>
          <span className={styles.genreText}>
            {dance.genre ? dance.genre.split(",")[0] : ""}
          </span>
        </div>
        <div className={styles.indicators}>
          <div className={styles.indicatorBlock}>
            <div className={styles.iconTextBox}>
              <TbBrandSpeedtest />
              <span>Բարդություն</span>
            </div>
            <div className={styles.bars}>
              {[1, 2, 3].map((level) => (
                <div
                  key={level}
                  className={`${styles.bar} ${
                    level <= difficultyLevel ? styles.active : ""
                  }`}
                />
              ))}
            </div>
          </div>
          <div className={styles.indicatorBlock}>
            <div className={styles.iconTextBox}>
              <RxLightningBolt />
              <span>Արագություն</span>
            </div>
            <div className={styles.bars}>
              {[1, 2, 3, 4, 5].map((level) => (
                <div
                  key={level}
                  className={`${styles.bar} ${
                    level <= speedLevel ? styles.active : ""
                  }`}
                />
              ))}
            </div>
          </div>
          <div className={styles.indicatorBlock}>
            <div className={styles.iconTextBox}>
              <LuUsers />
              <span>Սեռ</span>
            </div>
            <div className={styles.genderIcon}>
              {genderIcon[dance.gender] || <IoMaleFemaleOutline />}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.cornerDecoration}>
        <svg viewBox="0 0 100 100">
          <path d="M0,0 L100,0 L100,20 Q50,40 0,20 Z" />
          <path d="M0,0 L20,0 L20,100 Q40,50 20,0 Z" />
        </svg>
      </div>
    </div>
  );
};
