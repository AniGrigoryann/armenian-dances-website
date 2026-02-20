import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./home2Section.css";

export const Home2Section = () => {
  const [dances, setDances] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3005/dances")
      .then((res) => res.json())
      .then((data) => {
        const shuffled = [...data].sort(() => Math.random() - 0.5);
        setDances(shuffled.slice(0, 10));
      });
  }, []);

  return (
    <section className="home2Section">
      <div className="home2Header">
        <div className="decorLine" />
        <h2>Հայ-ազգային Պարեր</h2>
      </div>

      <div className="galleryWrapper">
        <div className="galleryScroll">
          {[...dances, ...dances].map((dance, index) => (
            <div key={index} className="danceCardb">
              <div className="imageWrapper">
                <img src={dance.images} alt={dance.name} />
              </div>
              <h3>{dance.name}</h3>
            </div>
          ))}
        </div>
      </div>

      <button className="seeMoreBtn" onClick={() => navigate("/dances")}>
        Բացահայտել բոլոր պարերը →
      </button>
    </section>
  );
};
