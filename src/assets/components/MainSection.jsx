import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const styles = {
  row: {
    margin: "20px auto",
    alignItems: "center",
    justifyContent: "center",
  },
  div: {
    width: "100%",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
  },
  temperature: {
    fontSize: "40px",
    fontWeight: "bold",
  },
  description: {
    fontSize: "20px",
    textTransform: "capitalize",
    margin: "0 20px",
    display: "block",
  },

  btn: {
    height: "40px",
    width: "60%",
    backgroundColor: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "10px",
    marginTop: "30px",
  },
};

const MainSection = ({ location, weather, getWeather }) => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 500);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 500);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (location.city && location.country) {
      getWeather(location);
    }
  }, [location]);

  return (
    <Container fluid>
      <Row style={styles.row}>
        <Col xs={12} sm={10} lg={8}>
          <div style={styles.div}>
            {weather && (
              <>
                <div className="w-100 d-flex align-items-center justify-content-center">
                  <img
                    style={styles.image}
                    alt={weather.weather[0].description}
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  />
                  <h3 style={{ fontSize: isMobile ? "30px" : "50px" }}>
                    {weather.name}, {weather.sys.country}
                  </h3>
                </div>
                <div className="d-flex flex-column align-items-center justify-content-evenly flex-wrap">
                  <p style={styles.temperature}>{weather.main.temp}°C</p>
                  <p style={styles.description}>
                    {weather.weather[0].description}
                  </p>
                </div>
                <div className="d-flex align-items-center justify-content-evenly">
                  <button
                    className="detail-btn"
                    style={{ ...styles.btn, padding: isMobile ? "10px" : "0" }}
                    onClick={() =>
                      navigate(
                        `/detail/${encodeURIComponent(weather.name)}/${weather.sys.country}`,
                      )
                    }
                  >
                    See more details
                  </button>
                </div>
              </>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default MainSection;
