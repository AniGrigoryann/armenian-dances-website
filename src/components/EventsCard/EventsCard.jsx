import styles from "./eventsCard.module.css";

export const EventCard = ({ event, dances, onToggleFav }) => {
  const bookmarked = !!event.favId;

  const randomDanceImage =
    dances && dances.length > 0
      ? dances[Math.floor(Math.random() * dances.length)].images
      : "/placeholder.jpg";

  const handleBookmark = async () => {
    if (onToggleFav) {
      await onToggleFav(event);
    }
  };

  return (
    <div className={styles.eventCard}>
      <div className={styles.imageWrapper}>
        <img
          src={Array.isArray(randomDanceImage) ? randomDanceImage[0] : randomDanceImage}
          alt={event.name}
          className={styles.eventImage}
        />
      </div>

      <div className={styles.cardContent}>
        <h3>{event.name}</h3>
        <p>{event.date} | {event.time}</p>
        <p>{event.location}</p>
      </div>

      <button className={styles.addbtn} onClick={handleBookmark}>
        {bookmarked ? "Պահպանված է" : "Պահպանել"}
      </button>
    </div>
  );
};