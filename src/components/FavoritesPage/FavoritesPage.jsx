import { useEffect, useState } from "react";
import { DanceCard } from "../DanceCard/DanceCard";
import styles from "./favoritesPage.module.css";

export const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [allDances, setAllDances] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3005/dances")
      .then((res) => res.json())
      .then((data) => setAllDances(data));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3005/favorites")
      .then((res) => res.json())
      .then((data) => setFavorites(data));
  }, []);

  const favoriteDances = favorites
    .filter((fav) => fav.userId === user?.id)
    .map((fav) => {
      const dance = allDances.find(
        (d) => d.id.toString() === fav.danceId.toString()
      );
      return dance ? { ...dance, favoriteId: fav.id } : null;
    })
    .filter(Boolean);

  const handleRemove = async (favoriteId) => {
    await fetch(`http://localhost:3005/favorites/${favoriteId}`, {
      method: "DELETE",
    });
    setFavorites((prev) => prev.filter((f) => f.id !== favoriteId));
  };

  return (
    <div className={styles.favoritesPage}>
      <h1>Սիրված Պարեր</h1>
      <div className={styles.favoritesBox}>
        {favoriteDances.length === 0 ? (
          <p>Դեռ սիրված պարեր չկան</p>
        ) : (
          favoriteDances.map((dance) => (
            <div key={dance.favoriteId} className={styles.cardWrapper}>
              <DanceCard dance={dance} />
              <button
                className={styles.removeBtn}
                onClick={() => handleRemove(dance.favoriteId)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
