import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MdOutlinePlace } from "react-icons/md";
import { LiaTheaterMasksSolid } from "react-icons/lia";
import { TbBrandSpeedtest } from "react-icons/tb";
import { RxLightningBolt } from "react-icons/rx";
import { LuUsers } from "react-icons/lu";
import { IoFemaleOutline, IoMaleFemaleOutline } from "react-icons/io5";
import { IoIosMale } from "react-icons/io";
import styles from "./danceDetails.module.css";

export const DanceDetails = ({ onFavoriteChange }) => {
  const { id } = useParams();
  const [dance, setDance] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);
  const [user, setUser] = useState(null);

  const difficultyMap = { Beginner: 1, Intermediate: 2, Advanced: 3 };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3005/dances")
      .then((res) => res.json())
      .then((data) => {
        const foundDance = data.find((d) => d.id.toString() === id);
        setDance(foundDance);
      })
      .catch((err) => console.error("Error fetching dance details:", err));
  }, [id]);

  useEffect(() => {
    if (!dance || !user) return;

    fetch("http://localhost:3005/favorites")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find(
          (item) =>
            item.danceId.toString() === dance.id.toString() &&
            item.userId === user.id
        );
        if (found) {
          setIsFavorite(true);
          setFavoriteId(found.id);
        } else {
          setIsFavorite(false);
          setFavoriteId(null);
        }
      })
      .catch((err) => console.error("Error fetching favorites:", err));
  }, [dance, user]);

  const handleFavorite = async () => {
    if (!dance || !user) return;

    if (!isFavorite) {
      const response = await fetch("http://localhost:3005/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id, // ✅ important!
          danceId: dance.id,
          name: dance.name,
          images: dance.images,
        }),
      });

      const newFavorite = await response.json();
      setIsFavorite(true);
      setFavoriteId(newFavorite.id);

      if (onFavoriteChange) onFavoriteChange(newFavorite, "add");
    } else {
      await fetch(`http://localhost:3005/favorites/${favoriteId}`, {
        method: "DELETE",
      });
      setIsFavorite(false);
      setFavoriteId(null);

      if (onFavoriteChange) onFavoriteChange({ id: favoriteId }, "remove");
    }
  };

  if (!dance) return <div className={styles.danceDetailsPage}>Loading...</div>;

  const genderIcon = {
    "Ա.": <IoIosMale />,
    "Տ.": <IoFemaleOutline />,
    "Տ.Ա.": <IoMaleFemaleOutline />,
  };

  const regions = dance.region ? dance.region.split(",") : [];
  const genres = dance.genre ? dance.genre.split(",") : [];
  const difficultyLevel = difficultyMap[dance.difficulty] || 1;
  const speedLevel = parseInt(dance.speed) || 1;

  return (
    <div className={styles.danceDetailsPage}>
      <div className={styles.detailsHero}>
        <img src={dance.images} alt={dance.name} className={styles.heroImage} />
        <div className={styles.heroOverlay}>
          <h1>{dance.name}</h1>
        </div>
      </div>
      <div className={styles.detailsContainer}>
        <div className={styles.detailsCard}>
          <h2>Պարի մասին ամբողջական տեղեկություն</h2>
          <div className={styles.tagGroup}>
            <div className={styles.iconBox}>
              <MdOutlinePlace />
              <div className={styles.tagTitle}>Տարածաշրջան</div>
            </div>
            <div className={styles.tags}>
              {regions.map((r, i) => (
                <span key={i} className={`${styles.tag} ${styles.regionTag}`}>
                  {r.trim()}
                </span>
              ))}
            </div>
          </div>
          <div className={styles.tagGroup}>
            <div className={styles.iconBox}>
              <LiaTheaterMasksSolid />
              <div className={styles.tagTitle}>Ժանր</div>
            </div>
            <div className={styles.tags}>
              {genres.map((g, i) => (
                <span key={i} className={`${styles.tag} ${styles.genreTag}`}>
                  {g.trim()}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.indicatorBlock}>
            <div className={styles.iconBox}>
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
            <div className={styles.iconBox}>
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

          <div className={styles.infoRow}>
            <div className={styles.iconBox}>
              <LuUsers />
              <span>Սեռ</span>
            </div>
            <div className={styles.genderIcon}>
              {genderIcon[dance.gender] || <IoMaleFemaleOutline />}
            </div>
          </div>

          <button
            onClick={handleFavorite}
            className={`${styles.addFavoriteBtn} ${
              isFavorite ? styles.activeFavorite : ""
            }`}
          >
            {isFavorite ? "Ավելացված է" : "Ավելացնել սիրված պարերին"}
          </button>
        </div>
        <div className={styles.descriptionBox}>
          <h2>Պարի նկարագրություն</h2>
          <p>{dance.description}</p>
        </div>
      </div>
      <div className={styles.musicSection}>
        <h2>Պարեղանակ</h2>
        <audio controls className={styles.audioPlayer}>
          <source src={dance.music || ""} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>

      <div className={styles.videoSection}>
        <h2>Ուսուցողական տեսանյութ</h2>
        <div className={styles.videoContainer}>
          {dance.tutorialVideo ? (
            <iframe
              src={`${dance.tutorialVideo}?rel=0&modestbranding=1&controls=0&showinfo=0&disablekb=1&fs=0`}
              title="Tutorial Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <p>Video will be added soon</p>
          )}
        </div>
      </div>

      <div className={styles.videoSection}>
        <h2>Պարի բեմական կատարում</h2>
        <div className={styles.videoContainer}>
          {dance.stageVideo ? (
            <iframe
              src={`${dance.stageVideo}?rel=0&modestbranding=1&controls=0&showinfo=0&disablekb=1&fs=0`}
              title="Stage Performance"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <p>Video will be added soon</p>
          )}
        </div>
      </div>
    </div>
  );
};
