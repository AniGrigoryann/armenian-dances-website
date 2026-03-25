import "./footer.css";
import { FiFacebook } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import { FaRegEnvelope } from "react-icons/fa6";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer>
      <div className="FooterSection">
        <div className="left-footer-side">
          <div className="cont-section">
            <h1 className="footerLogo">Հայ ազգային պարեր</h1>
            <div className="footer-text">
              <p>
                Պահպանելով մեր մշակութային ժառանգությունը ավանդական պարի
                հավերժական արվեստի միջոցով։
              </p>
            </div>
          </div>
          <div className="footer-Quick-Links">
            <h3>հղումներ</h3>
            <a href="/">Գլխավոր</a>
            <a href="/dances">Պարեր</a>
            <a href="/map">Քարտեզ</a>
            <a href="/events">Միջոցառումներ</a>
            <a href="/favorites">Սիրված պարեր</a>
          </div>
        </div>

        <div className="conect-With-Us">
          <h3>կապ հաստատեք մեզ հետ</h3>
          <div className="icins_box">
            <a
              href="https://www.facebook.com/karin.folk.group/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiFacebook />
            </a>
            <a
              href="https://www.instagram.com/karin_folk_group/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.youtube.com/c/KARINFolkDanceandSongGroup"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiYoutube />
            </a>
            <a
              href="https://mail.ru/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaRegEnvelope />
            </a>
          </div>
          <div className="contact_text">
            <p>
              Միացեք մեր համայնքին և տեղեկացված մնացեք մշակութային
              միջոցառումների և պարային դասերի մասին։
            </p>
          </div>
        </div>
      </div>
      <div className="horizontal-line"></div>
      <div className="bottom-footer">
        <p>© {currentYear} Armenian Folk Dances. All rights reserved.</p>
        <div className="bottom-footer-right">
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};
