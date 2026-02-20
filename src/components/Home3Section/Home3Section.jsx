import "./home3Section.css";
import ararat1Img from "../Home3Section/threeSecImg/ararat1.jpg";

export const Home3Section = () => {
  return (
    <div className="Home3Section">
      <div
        className="sec3background"
        style={{ backgroundImage: `url(${ararat1Img})` }}
      >
        <div className="sec-3-overlay" />
      </div>
      <div className="sec-3-context">
        <h2 className="sec-3-title">Միացե՛ք, մեր մշակույթային ճանապարհորդությանը</h2>
        <p>
          Հայկական ժողովրդական պարերը մեր պատմության, մշակույթի և ինքնության
          ուղերձն են։ Այս կայքը ստեղծվել է, որպեսզի յուրաքանչյուրը
          հնարավորություն ունենա բացահայտել, դիտել և սովորել մեր հարուստ պարային
          ժառանգությունը։ Դրանց ուսումնասիրումը հնարավորություն է տալիս ավելի
          խորությամբ ճանաչել մեր հարուստ պարային ժառանգությունը, պահպանել այն
          սերունդներին փոխանցելու համար և պահել մշակութային ինքնությունը
          ժամանակի փոփոխություններից անկախ։
        </p>
      </div>
    </div>
  );
};
