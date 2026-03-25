import { useEffect, useState } from "react";
import { EventCard } from "../EventsCard/EventsCard";
import styles from "./eventsPage.module.css";

export const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [dances, setDances] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 5; 

  useEffect(() => {
   
    fetch("http://localhost:3005/dances")
      .then((res) => res.json())
      .then((data) => setDances(data))
      .catch((err) => console.error(err));

  
    fetch("http://localhost:3005/events")
      .then((res) => res.json())
      .then((data) => {
        const sorted = data.sort((a, b) => {
          const [dayA, monthA, yearA] = a.date.split("-").map(Number);
          const [dayB, monthB, yearB] = b.date.split("-").map(Number);
          return (
            new Date(yearB, monthB - 1, dayB) -
            new Date(yearA, monthA - 1, dayA)
          );
        });
        setEvents(sorted);
      })
      .catch((err) => console.error(err));
  }, []);


  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);

  const totalPages = Math.ceil(events.length / eventsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={styles.eventsPageSection}>
      <header className={styles.eventsHeader}>
        <div className={styles.decorativeTop}>
          <div className={styles.line}></div>
          <div className={styles.circle}></div>
          <div className={styles.line}></div>
        </div>

        <h1 className={styles.eventsTitle}>
         Միջոցառումներ
        </h1>

        <p className={styles.eventsSubtitle}>
          Ստացեք տեղեկատվություն բոլոր մոտակա պարային, երաժշտական և մշակութային
          միջոցառումների մասին:
        </p>

        <div className={styles.decorativeBottom}>
          <div className={styles.bottomLine}></div>
          <div className={styles.circle}></div>
          <div className={styles.bottomLine}></div>
        </div>
      </header>

      <div className={styles.eventsCardBox}>
        {currentEvents.map((event) => (
          <EventCard key={event.id} event={event} dances={dances} />
        ))}
      </div>

  
      <div className={styles.pagination}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={`${styles.pageBtn} ${
              currentPage === i + 1 ? styles.active : ""
            }`}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};
