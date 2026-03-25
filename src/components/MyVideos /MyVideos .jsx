import styles from "./myVideos.module.css";

export const MyVideos = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Իմ Տեսանյութերը</h2>

      <div className={styles.videoList}>
        <div className={styles.videoCard}>Տեսանյութ 1</div>
        <div className={styles.videoCard}>Տեսանյութ 2</div>
        <div className={styles.videoCard}>Տեսանյութ 3</div>
      </div>
    </div>
  );
};
