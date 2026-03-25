import { useEffect, useState } from "react";
import styles from "./mapPage.module.css";
import mapImg from "./mapPageImages/mapImg.png";
import { DanceCard } from "../DanceCard/DanceCard";

export const MapPage = () => {
  const [dances, setDances] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3005/dances")
      .then((res) => res.json())
      .then((data) => setDances(data))
      .catch((err) => console.error("Error fetching dances:", err));
  }, []);

  const regionsData = [
    { id: 1, name: "Ալաշկերտ", top: "44%", left: "51%" },
    { id: 2, name: "Կարին", top: "43%", left: "36%" },
    { id: 3, name: "Տարոն", top: "60%", left: "45%" },
    { id: 4, name: "Սասուն", top: "70%", left: "35%" },
    { id: 5, name: "Վան", top: "68%", left: "55%" },
    { id: 6, name: "Ուրմիա", top: "83%", left: "65%" },
    { id: 7, name: "Վասպուրական", top: "61%", left: "68%" },
    { id: 8, name: "Համշեն", top: "31%", left: "38%" },
    { id: 9, name: "Սղերդ", top: "72%", left: "50%" },
    { id: 10, name: "Բալու", top: "59%", left: "29%" },
    { id: 11, name: "Մուշ", top: "63%", left: "41%" },
  ];

  const filteredDances = selectedRegion
    ? dances.filter((dance) => dance.region.includes(selectedRegion.name))
    : [];

  return (
    <div className={styles.dancePageSection}>


      <header className={styles.danceHeader}>
        <div className={styles.decorativeTop}>
          <div className={styles.line}></div>
          <div className={styles.circle}></div>
          <div className={styles.line}></div>
        </div>

        <h1 className={styles.danceTitle}>Հայկական Ժողովրդական Պարեր</h1>
        <div className={styles.decorativeBottom}>
          <div className={styles.bottomLine}></div>
          <div className={styles.circle}></div>
          <div className={styles.bottomLine}></div>
        </div>
      </header>


      <div className={styles.mapContainer}>
        <div className={styles.mapWrapper}>
          <img src={mapImg} alt="Հայկական լեռնաշխարհի քարտեզ" className={styles.mapImage} />
          <div className={styles.mapOverlay} />
          {regionsData.map((region) => (
            <span
              key={region.id}
              className={`${styles.regionTag} ${selectedRegion?.name === region.name ? styles.active : ""}`}
              style={{ top: region.top, left: region.left }}
              onClick={() => setSelectedRegion(region)}
            >
              {region.name}
            </span>
          ))}
        </div>
      </div>

 
      {selectedRegion && (
        <div className={styles.regionInfoBox}>
          {filteredDances.length > 0 ? (
            <div className={styles.danceCardsGrid}>
              {filteredDances.map((dance) => (
                <DanceCard key={dance.id} dance={dance} />
              ))}
            </div>
          ) : (
            <p className={styles.empty}>Այս տարածաշրջանի համար պարեր դեռ ավելացված չեն։</p>
          )}
        </div>
      )}

      {!selectedRegion && (
        <div className={styles.defaultMessage}>
          Քարտեզից ընտրեք որևէ տարածաշրջան՝ տվյալ շրջանի հայկական պարերը տեսնելու համար։
        </div>
      )}
    </div>
  );
};