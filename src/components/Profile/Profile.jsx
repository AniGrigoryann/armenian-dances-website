import { useState, useEffect } from "react";
import { PersonalInfo } from "../PersonalInfo/PersonalInfo";
import { ProfileSidebar } from "../ProfileSidebar/ProfileSidebar";
import { DanceCard } from "../DanceCard/DanceCard";
import { EventCard } from "../EventsCard/EventsCard";
import profileBg from "./profileImg/armNationalBg.jpg";
import styles from "./profile.module.css";

export const Profile = () => {
  const [activeTab, setActiveTab] = useState("dances");
  const [user, setUser] = useState(null);

  const [allDances, setAllDances] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const [allEvents, setAllEvents] = useState([]);
  const [favEvents, setFavEvents] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
    else fetch("http://localhost:3005/users/1").then(r => r.json()).then(setUser);
  }, []);

  useEffect(() => { fetch("http://localhost:3005/dances").then(r => r.json()).then(setAllDances); }, []);
  useEffect(() => { fetch("http://localhost:3005/events").then(r => r.json()).then(setAllEvents); }, []);
  useEffect(() => { fetch("http://localhost:3005/favorites").then(r => r.json()).then(setFavorites); }, []);
  useEffect(() => { fetch("http://localhost:3005/favevents").then(r => r.json()).then(setFavEvents); }, []);

  const favoriteDances = favorites
    .filter(f => f.userId === user?.id)
    .map(f => ({ ...allDances.find(d => d.id === f.danceId), favoriteId: f.id }))
    .filter(Boolean);

  
  const mergedEvents = allEvents.map(e => {
    const fav = favEvents.find(f => f.eventId === e.id && f.userId === user?.id);
    return { ...e, favId: fav?.id || null };
  });

  const handleRemoveDance = async (favoriteId) => {
    await fetch(`http://localhost:3005/favorites/${favoriteId}`, { method: "DELETE" });
    setFavorites(prev => prev.filter(f => f.id !== favoriteId));
  };

  const handleToggleEventFavorite = async (event) => {
    if (!user) return;

    if (!event.favId) {
      // Ավելացնել
      const res = await fetch("http://localhost:3005/favevents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          eventId: event.id,
          name: event.name,
          date: event.date,
          location: event.location
        })
      });
      const newFav = await res.json();
      setFavEvents(prev => [...prev, newFav]);
    } else {
     
      await fetch(`http://localhost:3005/favevents/${event.favId}`, { method: "DELETE" });
      setFavEvents(prev => prev.filter(f => f.id !== event.favId));
    }
  };

  const handleRemoveEvent = async (favId) => {
    await fetch(`http://localhost:3005/favevents/${favId}`, { method: "DELETE" });
    setFavEvents(prev => prev.filter(f => f.id !== favId));
  };

  return (
    <div className={styles.page}>
      <div className={styles.bg} style={{ backgroundImage: `url(${profileBg})` }}>
        <div className={styles.overlay}></div>
      </div>

      <div className={styles.wrapper}>
        <div className={styles.sidebar}>
          <ProfileSidebar
            name={user?.name}
            favoritesCount={favoriteDances.length}
            eventsCount={favEvents.filter(f => f.userId === user?.id).length}
          />
        </div>

        <div className={styles.content}>
          {user && <PersonalInfo user={user} onUpdateUser={setUser} />}

          <div className={styles.tabs}>
            <button className={activeTab === "dances" ? styles.active : ""} onClick={() => setActiveTab("dances")}>
              Սիրված Պարեր
            </button>
            <button className={activeTab === "events" ? styles.active : ""} onClick={() => setActiveTab("events")}>
              Պահպանված Միջոցառումներ
            </button>
          </div>

          <div className={styles.cards}>
            {activeTab === "dances" ? (
              favoriteDances.length === 0 ? <p>Դեռ սիրված պարեր չկան</p> :
              favoriteDances.map(d => (
                <div key={d.favoriteId} className={styles.cardWrapper}>
                  <DanceCard dance={d} />
                  <button className={styles.removeBtn} onClick={() => handleRemoveDance(d.favoriteId)}>✕</button>
                </div>
              ))
            ) : (
              mergedEvents.filter(e => e.favId).length === 0 ? <p>Դեռ միջոցառումներ չկան</p> :
              mergedEvents.filter(e => e.favId).map(event => (
                <div key={event.favId} className={styles.eventCardWrapper}>
                  <EventCard
                    event={event}
                    dances={allDances}
                    onToggleFav={handleToggleEventFavorite}
                    onRemove={handleRemoveEvent}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};