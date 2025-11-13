import { useState, useEffect } from "react";

function App() {
  const [properties, setProperties] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/properties");
        const data = await response.json();
        setProperties(data.results);
        console.log(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadData();
  }, []);

  const filteredProperties = properties.filter((prop) =>
    prop.area_name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Belmont North Properties</h1>
      <input
        type="text"
        placeholder="Search by street or suburb"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "1rem", padding: "0.5rem", width: "300px" }}
      />

      <div>
        {filteredProperties.map((prop) => (
          <div key={prop.gnaf_pid}>
            <h2>{prop.area_name}</h2>
            <p>
              <strong>Price:</strong> ${prop.price?.toLocaleString()}
            </p>
            <p>
              <strong>Bedrooms:</strong> {prop.attributes?.bedrooms || "N/A"}
            </p>
            <p>
              <strong>Bathrooms:</strong> {prop.attributes?.bathrooms || "N/A"}
            </p>
            <p>{prop.attributes?.description?.slice(0, 150)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
