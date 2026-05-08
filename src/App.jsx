import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import SearchBar from "./assets/components/SearchBar";
import MainSection from "./assets/components/MainSection";
import DetailPage from "./assets/components/DetailPage";
import { Route, Routes, BrowserRouter } from "react-router-dom";

const API_KEY = "dd451ef66ea75fe482ae913f15e642c1";

function App() {
  const [locationInput, setLocationInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState({ city: "", country: "" });

  const getSuggestions = (locationInput) => {
    fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=${locationInput}&limit=10&appid=${API_KEY}`,
    )
      .then((response) => response.json())
      .then((data) => setSuggestions(data))
      .catch((err) => {
        throw new Error(err);
      });
  };

  // get meteo api fetch
  const getWeather = (location) => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location.city},${location.country}&appid=${API_KEY}&units=metric`,
    )
      .then((response) => response.json())
      .then((data) => setWeather(data))
      .catch((err) => {
        throw new Error(err);
      });
  };
  //};

  // return content
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchBar
                locationInput={locationInput}
                setLocationInput={setLocationInput}
                suggestions={suggestions}
                setSuggestions={setSuggestions}
                getSuggestions={getSuggestions}
                location={location}
                setLocation={setLocation}
              />
              <MainSection
                location={location}
                weather={weather}
                getWeather={getWeather}
              />
            </>
          }
        />
        <Route
          path="/detail/:city-:country"
          element={<DetailPage location={location} getWeather={getWeather} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
