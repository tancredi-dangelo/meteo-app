import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const styles = {
  row: {
    margin: "20px auto",
    alignItems: "center",
    justifyContent: "center",
  },

  div: {
    width: "100%",
    backgroundColor: "rbga(255, 255, 255, 0)",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
  },

  h3: {
    verticalAlign: "center",
    fontSize: "60px",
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

  image: {
    width: "25%",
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
  // ROUTING CONSTS
  const navigate = useNavigate();

  // INITIALIZE GET WEATHER ON LOCATION CHANGE ( = COMPONENT-DID-UPDATE)
  useEffect(() => {
    if (location.city && location.country) {
      getWeather(location);
    }
  }, [location]);

  // RETURN CONTENT
  return (
    <Container fluid>
      <Row style={styles.row}>
        <Col xs={12} sm={10} md={8} lg={6}>
          <div style={styles.div}>
            {weather && (
              <>
                <div className="w-100 d-flex align-items-center justify-content-center">
                  <img
                    style={styles.image}
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  />
                  <h3 style={styles.h3}>
                    {weather.name}, {weather.sys.country}
                  </h3>
                </div>
                <div className="d-flex flex-column align-items-center justify-content-evenly flex-wrap">
                  <p style={styles.temperature}> {weather.main.temp}°C</p>
                  <p style={styles.description}>
                    {weather.weather[0].description}
                  </p>
                </div>

                <div className="d-flex align-items-center justify-content-evenly">
                  <button
                    className="detail-btn"
                    style={styles.btn}
                    onClick={() => {
                      navigate(
                        `/detail/${encodeURIComponent(weather.name)}/${weather.sys.country}`,
                      );
                    }}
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
