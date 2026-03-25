import { Route, Routes } from "react-router-dom";
import "./App.css";
import { DancePage } from "./components/DancePage/DancePage";
import { MapPage } from "./components/MapPage/MapPage";
import { EventsPage } from "./components/EventsPage/EventsPage";
import { NavigationManu } from "./components/NavigationMenu/NavigationMenu";
import { HomeSection } from "./components/HomeSection/HomeSection";
import { NotFound } from "./components/NotFound/NotFound";
import { Footer } from "./components/Footer/Footer";
import { DanceDetails } from "./components/DanceDetails/DanceDetails";
import { Registration } from "./components/Registration/Registr";
import { LogIn } from "./components/LogIn/LogIn";
import { Profile } from "./components/Profile/Profile";


function App() {
  return (
    <div className="App">
      <NavigationManu />
      <Routes>
        <Route path="/" element={<HomeSection />} />
        <Route path="logIn" element={<LogIn />} />
        <Route path="reg" element={<Registration/>} />
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/dances" element={<DancePage />} />
        <Route path="/dances/:id" element={<DanceDetails />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
