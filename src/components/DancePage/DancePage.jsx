import { useEffect, useState } from "react";
import { DanceCard } from "../DanceCard/DanceCard";
import "./dancePage.css";

export const DancePage = () => {
  const [dances, setDances] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const dancesPerPage = 9;

  useEffect(() => {
    fetch("http://localhost:3005/dances")
      .then((res) => res.json())
      .then((data) => setDances(data))
      .catch((err) => console.error("Error fetching dances:", err));
  }, []);
  const indexOfLastDance = currentPage * dancesPerPage;
  const indexOfFirstDance = indexOfLastDance - dancesPerPage;
  const currentDances = dances.slice(indexOfFirstDance, indexOfLastDance);

  const totalPages = Math.ceil(dances.length / dancesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="dancePageSection">
      <header className="danceHeader">
        <div className="decorativeTop">
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
        </div>

        <h1 className="danceTitle">Հայկական Ժողովրդական Պարեր</h1>

        <p className="danceSubtitle">
          Հայաստանի հարուստ մշակութային ժառանգության արտացոլումը ավանդական պարի
          արվեստի միջոցով։ Յուրաքանչյուր շարժում պատմում է մեր նախնիների
          պատմությունը։
        </p>

        <div className="decorativeBottom">
          <div className="bottomLine"></div>
          <div className="circle"></div>
          <div className="bottomLine"></div>
        </div>
      </header>

      <div className="dance-card-box">
        {currentDances.map((dance) => (
          <DanceCard key={dance.id} dance={dance} />
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={`pageBtn ${currentPage === i + 1 ? "active" : ""}`}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};
