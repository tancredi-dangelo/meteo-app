import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const API_KEY = "dd451ef66ea75fe482ae913f15e642c1";

const DetailPage = () => {
  const { city, country } = useParams();
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!city || !country) return;

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${API_KEY}&units=metric`,
    )
      .then((res) => res.json())
      .then((data) => setWeather(data));
  }, [city, country]);

  return (
    <div>
      <h1>
        {city}, {country}
      </h1>

      {weather && weather.main && (
        <div>
          <p>Temp: {weather.main.temp}°C</p>
          <p style={{ textTransform: "capitalize" }}>
            {weather.weather[0].description}
          </p>
        </div>
      )}
    </div>
  );
};

export default DetailPage;
