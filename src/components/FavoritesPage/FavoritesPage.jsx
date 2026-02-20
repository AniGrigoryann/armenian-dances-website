import { useEffect, useState } from "react";
import { DanceCard } from "../DanceCard/DanceCard";
import styles from "./favoritesPage.module.css";

export const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [allDances, setAllDances] = useState([]);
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

  const handleRemove = async (favoriteId) => {
    await fetch(`http://localhost:3005/favorites/${favoriteId}`, {
      method: "DELETE",
    });

    setFavorites((prev) => prev.filter((item) => item.id !== favoriteId));
  };

  
  const favoriteDances = favorites
    .map((fav) => {
      const dance = allDances.find((d) => d.id === fav.danceId);
      return dance ? { ...dance, favoriteId: fav.id } : null;
    })
    .filter(Boolean); 

  return (
    <div className={styles.favoritesPage}>
      <header className="danceHeader">
        <div className="decorativeTop">
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
        </div>

        <h1 className="danceTitle">Սիրված Պարեր</h1>


        <div className="decorativeBottom">
          <div className="bottomLine"></div>
          <div className="circle"></div>
          <div className="bottomLine"></div>
        </div>
      </header>
      <div className={styles.favoritesBox}>
        {favoriteDances.length === 0 ? (
          <p>Դեռ ավելացված պարեր չկան</p>
        ) : (
          favoriteDances.map((dance) => (
            <div
              key={dance.favoriteId}
              style={{ position: "relative", marginBottom: "20px" }}
            >
              <DanceCard dance={dance} />

              <button
                onClick={() => handleRemove(dance.favoriteId)}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  zIndex: 10,
                  background: "#d4a574",
                  border: "none",
                  borderRadius: "8px",
                  padding: "6px 12px",
                  cursor: "pointer",
                  color: "#fff",
                  fontWeight: "bold",
                }}
              >
                Հեռացնել
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
