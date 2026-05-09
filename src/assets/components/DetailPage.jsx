import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const API_KEY = "dd451ef66ea75fe482ae913f15e642c1";

const styles = {
  div: {
    padding: "1.6rem",
    marginBottom: "1.2rem",
    borderRadius: "20px",

    background: "rgba(255, 255, 255, 0.12)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",

    border: "1px solid rgba(255, 255, 255, 0.2)",

    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.2),
      inset 0 1px 0 rgba(255, 255, 255, 0.15)
    `,
  },
  statRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "0.75rem",
  },
  statRow2: {
    padding: "0.4rem",
    background: "rgba(255, 255, 255, 0.12)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    borderRadius: "5px",
    cursor: "pointer",
  },
  btn: {
    minHeight: "40px",
    width: "30%",
    backgroundColor: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "10px",
    marginTop: "30px",
  },
};

const DetailPage = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 500);

  const { city, country } = useParams();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const navigate = useNavigate();

  const getHourly = () => {
    if (!forecast) return [];
    const today = new Date().toISOString().split("T")[0];
    const todayEntries = forecast.list.filter((entry) =>
      entry.dt_txt.startsWith(today),
    );
    return todayEntries.length > 0 ? todayEntries : forecast.list.slice(0, 4);
  };

  const getWeekly = () => {
    if (!forecast) return [];
    return forecast.list
      .filter((entry) => entry.dt_txt.includes("12:00:00"))
      .map((entry) => ({
        ...entry,
        weekday: new Date(entry.dt_txt).toLocaleDateString("en-US", {
          weekday: "short",
        }),
      }));
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 500);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!city || !country) return;

    // current weather
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${API_KEY}&units=metric`,
    )
      .then((res) => res.json())
      .then((data) => setWeather(data))
      .catch((err) => {
        throw new Error(err);
      });

    // forecast
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city},${country}&appid=${API_KEY}&units=metric`,
    )
      .then((res) => res.json())
      .then((data) => setForecast(data));
  }, [city, country]);

  return (
    <div>
      {weather && weather.main && (
        <Container className="my-5">
          <Row className="mx-auto justify-content-center">
            <Col xs={12} md={6}>
              <div style={styles.div}>
                <div className="d-flex flex-column align-items-center justify-content-evenly mb-2">
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  />

                  <h1 className="text-center">
                    {city}, {country}
                  </h1>
                </div>

                <h1 className="text-center mb-4">{weather.main.temp}°C</h1>

                <div className="d-flex text-center align-items-center justify-content-evenly text-secondary mb-3">
                  <p>Min. {weather.main.temp_min}°C</p>
                  <p>Max. {weather.main.temp_max}°C</p>
                </div>

                <div className={`text-secondary ${isMobile ? "px-0" : "px-5"}`}>
                  <div style={styles.statRow}>
                    <span>Feels like</span>
                    <span>{weather.main.feels_like}°C</span>
                  </div>

                  <div style={styles.statRow}>
                    <span>Humidity</span>
                    <span>{weather.main.humidity}%</span>
                  </div>

                  <div style={styles.statRow}>
                    <span>Wind</span>
                    <span>{weather.wind.speed} m/s</span>
                  </div>

                  <div style={styles.statRow}>
                    <span>Clouds</span>
                    <span>{weather.clouds.all}%</span>
                  </div>

                  <div style={styles.statRow} className="text-end">
                    <span>Description</span>

                    <span style={{ textTransform: "capitalize" }}>
                      {weather.weather[0].description}
                    </span>
                  </div>
                </div>
              </div>
            </Col>

            <Col xs={12} md={6}>
              {/* HOURLY */}
              <div style={styles.div}>
                <h5 className="text-secondary mb-3">Today's Forecast</h5>
                <div className="d-flex align-items-center justify-content-center">
                  {getHourly().map((entry, i) => (
                    <div
                      key={i}
                      className="text-center text-secondary d-flex flex-column mx-1"
                      style={styles.statRow2}
                    >
                      <span>{entry.dt_txt.split(" ")[1].slice(0, 5)}</span>
                      <img
                        src={`https://openweathermap.org/img/wn/${entry.weather[0].icon}.png`}
                        alt={entry.weather[0].description}
                        style={{ width: "40px" }}
                      />
                      <span>{Math.round(entry.main.temp)}°C</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WEEKLY */}
              <div style={styles.div}>
                <h5 className="text-secondary mb-3">5-Day Forecast</h5>
                <div
                  className={`d-flex ${isMobile ? "flex-column" : ""} align-items-center justify-content-center`}
                >
                  {getWeekly().map((entry, i) => (
                    <div
                      key={i}
                      className={`${isMobile ? "container-fluid d-flex align-items-center justify-content-evenly text-secondary my-1" : "text-center text-secondary d-flex flex-column mx-1"}`}
                      style={styles.statRow2}
                    >
                      <span>{entry.weekday}</span>
                      <img
                        src={`https://openweathermap.org/img/wn/${entry.weather[0].icon}.png`}
                        alt={entry.weather[0].description}
                        style={{ width: "40px" }}
                      />
                      <span>{Math.round(entry.main.temp)}°C</span>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
          <div className="mx-auto d-flex justify-content-center">
            <button
              className="detail-btn"
              style={{ ...styles.btn, padding: isMobile ? "10px" : "0" }}
              onClick={() => navigate("/")}
            >
              Go back to Home Page
            </button>
          </div>
        </Container>
      )}
    </div>
  );
};

export default DetailPage;
