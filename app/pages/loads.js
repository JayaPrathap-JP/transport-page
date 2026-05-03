import { useEffect, useState } from "react";
import axios from "axios";

export default function Loads() {
  const [loads, setLoads] = useState([]);

  useEffect(() => {
    axios.get("https://lorry-worker.user-temp1996.workers.dev/loads")
      .then(res => setLoads(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Available Loads</h2>

      {loads.map(load => (
        <div key={load.id} style={card}>
          <p><b>{load.from_location}</b> → <b>{load.to_location}</b></p>
          <p>{load.material} | {load.tonnage}</p>

          <button onClick={() => alert("Coming next")}>
            I Have Lorry
          </button>
        </div>
      ))}
    </div>
  );
}

const card = {
  border: "1px solid #ddd",
  padding: "15px",
  margin: "10px 0",
  borderRadius: "8px"
};