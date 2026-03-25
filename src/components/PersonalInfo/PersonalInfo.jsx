import { useState } from "react";
import styles from "./personalInfo.module.css";
import { FiUser, FiFileText } from "react-icons/fi";
import { AiOutlineMail } from "react-icons/ai";
import { CiCalendar } from "react-icons/ci";

export const PersonalInfo = ({ user, onUpdateUser }) => {
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    name: user.name,
    surname: user.surname,
    email: user.email,
    about: user.about || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    fetch(`http://localhost:3005/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((updatedUser) => {
        if (onUpdateUser) onUpdateUser(updatedUser); 
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setEditMode(false);
      })
      .catch(() => console.error("Error saving user data"));
  };

  return (
    <div className={styles.container}>
      <div className={styles.persiEdit}>
        <h2 className={styles.title}>Անձնական Տվյալներ</h2>
        {editMode ? (
          <div style={{ marginTop: "16px", display: "flex", gap: "12px" }}>
            <button className={styles.saveBtn} onClick={handleSave}>
              Պահպանել
            </button>
            <button
              className={styles.cancelBtn}
              onClick={() => setEditMode(false)}
            >
              Չեղարկել
            </button>
          </div>
        ) : (
          <button className={styles.editBtn} onClick={() => setEditMode(true)}>
            Փոփոխել
          </button>
        )}
      </div>
      <div className={styles.goldLine} />

      <div className={styles.info}>
        
        <div className={styles.field}>
          <div className={styles.iconBox}>
            <FiUser />
          </div>
          <div className={styles.iconText}>
            <span>Անուն</span>
            {editMode ? (
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            ) : (
              <span className={styles.value}>{formData.name}</span>
            )}
          </div>
        </div>

  
        <div className={styles.field}>
          <div className={styles.iconBox}>
            <FiUser />
          </div>
          <div className={styles.iconText}>
            <span>Ազգանուն</span>
            {editMode ? (
              <input
                type="text"
                name="surname"
                value={formData.surname}
                onChange={handleChange}
              />
            ) : (
              <span className={styles.value}>{formData.surname}</span>
            )}
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.iconBox}>
            <AiOutlineMail />
          </div>
          <div className={styles.iconText}>
            <span>Էլ. հասցե</span>
            {editMode ? (
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            ) : (
              <span className={styles.value}>{formData.email}</span>
            )}
          </div>
        </div>

       
        <div className={styles.field}>
          <div className={styles.iconBox}>
            <CiCalendar />
          </div>
          <div className={styles.iconText}>
            <span>Միացման ամսաթիվ</span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className={styles.goldLine2} />

    
      <div className={styles.about}>
        <div className={styles.iconBox}>
          <FiFileText />
        </div>
        <div className={styles.aboutContent}>
          <h4>Իմ Մասին</h4>
          {editMode ? (
            <textarea
              name="about"
              value={formData.about}
              onChange={handleChange}
            />
          ) : (
            <p>{formData.about}</p>
          )}
        </div>
      </div>

   
    </div>
  );
};
