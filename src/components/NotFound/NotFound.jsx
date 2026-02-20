import { Link } from "react-router-dom";
import "./notFound.css";

export const NotFound = () => {
  return (
    <div className="notFound">
      <div className="notFoundCard">
        <h1>Էջը չի գտնվել</h1>
        <p>
          Հնարավոր է՝ էջը տեղափոխվել է, ջնջվել կամ հղումը սխալ է։ Խնդրում ենք
          վերադառնալ գլխավոր էջ։
        </p>

        <Link to="/" className="backHomeBtn">
          Վերադառնալ գլխավոր էջ
        </Link>
      </div>
    </div>
  );
};
