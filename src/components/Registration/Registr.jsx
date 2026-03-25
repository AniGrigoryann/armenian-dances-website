import { useState } from "react";
import styles from "./reg.module.css";
import regImg from "./RegImg/regImg.jpg";
import { useNavigate } from "react-router-dom";

export const Registration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (formData.password !== formData.confirmPassword) {
      setError("Գաղտնաբառերը չեն համընկնում");
      return;
    }

    const newUser = {
      name: formData.name,
      surname: formData.surname,
      email: formData.email,
      password: formData.password,
    };

    fetch("http://localhost:3005/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
       
        localStorage.setItem("user", JSON.stringify(data));

        setSuccess(true);

        navigate("/profile", { state: { user: data } });
      });
  };

  return (
    <div className={styles.logInSection}>
      <div
        className={styles.logBg}
        style={{ backgroundImage: `url(${regImg})` }}
      >
        <div className={styles.logOverlay} />
      </div>

      <div className={styles.formCard}>
        <h1 className={styles.title}>Գրանցում</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Անուն"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="surname"
            placeholder="Ազգանուն"
            value={formData.surname}
            onChange={handleChange}
            required
          />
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
          <input
            type="password"
            name="confirmPassword"
            placeholder="Կրկնել գաղտնաբառը"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit" className={styles.submitBtn}>
            Գրանցվել
          </button>
        </form>

        {error && <p className={styles.errorMsg}>{error}</p>}
        {success && <p className={styles.successMsg}>Գրանցումը հաջողվեց</p>}
      </div>
    </div>
  );
};
