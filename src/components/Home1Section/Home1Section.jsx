import "./home1Section.css";
import home1img from "./Home1Images/home1img.jpg";
import { useNavigate } from "react-router-dom";

export const Home1Section = ({ onScrollClick }) => {
  const navigate = useNavigate();
  return (
    <section className="home-hero">
      <div
        className="home-hero-bg"
        style={{ backgroundImage: `url(${home1img})` }}
      >
        <div className="home-hero-overlay" />
      </div>

      <div className="home-hero-content">
        <h1 className="home-hero-title">Հայաստանի Ոգին</h1>
        <p className="home-hero-subtitle">
          Որտեղ հինավուրց ռիթմերը միաձուլվում են հավերժական ավանդույթներին
        </p>
        <p className="home-hero-text">
          Բացահայտեք հայկական ժողովրդական պարերի հարուստ ժառանգությունը՝
          սերնդեսերունդ փոխանցվող կենդանի ավանդույթ, որն արտացոլում է մեր
          մշակույթը, պատմությունը և ժողովրդի ոգին
        </p>
        <div className="regBtnBox">
          <button className="regBtn"onClick={() => navigate("/login")}>Մուտք գործել</button>
          <button className="regBtn" onClick={() => navigate("/reg")}>
            Գրանցվել
          </button>
        </div>
      </div>

      <div className="scroll-indicator" onClick={onScrollClick}>
        <span />
      </div>
    </section>
  );
};
