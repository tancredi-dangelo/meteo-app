import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";

const styles = {
  row: {
    margin: "40px auto",
  },
  div: {
    backgroundColor: "rgba(255, 255, 255, 0)",
    border: "none",
    borderRadius: "10px",
    color: "rgba(255, 255, 255, 0.822)",
    fontWeight: "100",
  },

  input: {
    flex: 1,
    height: "40px",
    border: "none",
    borderRadius: "10px",
    paddingLeft: "10px",
    fontSize: "22px",
    textDecoration: "none",
  },
  suggestionsDiv: {
    margin: "20px auto",
  },

  suggestion: {
    backgroundColor: "rgba(255, 255, 255, 0.422)",
    border: "none",
    borderRadius: "10px",
    padding: "10px",
    margin: "5px 10px",
    color: "black",
    cursor: "pointer",
  },
};

const SearchBar = ({
  locationInput,
  setLocationInput,
  suggestions,
  setSuggestions,
  getSuggestions,
  getMeteo,
  location,
  setLocation,
}) => {
  return (
    <Row className="text-center justify-content-center" style={styles.row}>
      <Col xs={12} sm={10} md={8} lg={6}>
        <div style={styles.div}>
          <Row className="w-100 d-flex align-items-center">
            <Col xs={12} sm={6}>
              <h2>Search Location</h2>
            </Col>
            <Col xs={12} sm={6} className="p-0">
              <input
                className="location-search-input"
                type="text"
                style={styles.input}
                value={locationInput}
                onChange={(e) => {
                  setLocationInput(e.target.value);
                  getSuggestions(e.target.value);
                }}
              />
            </Col>
          </Row>
        </div>
      </Col>
      <Col xs={12}>
        {suggestions.length > 0 && (
          <Row className="g-1 justify-content-center mt-4">
            {suggestions.map((s, index) => (
              <Col xs="auto" key={index}>
                <div
                  className="suggestion"
                  style={styles.suggestion}
                  onClick={() => {
                    setLocation({ city: s.name, country: s.country });
                    setSuggestions([]);
                    setLocationInput("");
                  }}
                >
                  {s.name}, {s.country}
                </div>
              </Col>
            ))}
          </Row>
        )}
      </Col>
    </Row>
  );
};
export default SearchBar;
