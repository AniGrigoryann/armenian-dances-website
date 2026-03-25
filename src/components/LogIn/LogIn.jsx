import { useState } from "react";
import styles from "./logIn.module.css";
import regImg2 from "./LogImg/regImg2.jpg";
import { useNavigate } from "react-router-dom";

export const LogIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    fetch(
      `http://localhost:3005/users?email=${formData.email}&password=${formData.password}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          const user = data[0];

          localStorage.setItem("user", JSON.stringify(user));

          setSuccess(true);

          navigate("/profile", { state: { user } });

          setFormData({ email: "", password: "" });
        } else {
          setError("Սխալ Email կամ Գաղտնաբառ");
        }
      })
      .catch(() => setError("Սերվերի սխալ, փորձեք ավելի ուշ"));
  };

  return (
    <div className={styles.registrSec}>
      <div
        className={styles.logBg}
        style={{ backgroundImage: `url(${regImg2})` }}
      >
        <div className={styles.logOverlay} />
      </div>

      <div className={styles.formCard}>
        <h1 className={styles.title}>Մուտք</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Գաղտնաբառ"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className={styles.submitBtn}>
            Մուտք
          </button>
        </form>

        {error && <p className={styles.errorMsg}>{error}</p>}
        {success && <p className={styles.successMsg}>Մուտքը հաջողվեց</p>}
      </div>
    </div>
  );
};
