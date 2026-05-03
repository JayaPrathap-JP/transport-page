import { useState } from "react";
import axios from "axios";

export default function Post() {
  const [form, setForm] = useState({});

  const handleSubmit = async () => {
    await axios.post("YOUR_WORKER_URL/post-load", form);
    alert("Submitted Successfully!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Post Load</h2>

      <input placeholder="From" onChange={e => setForm({...form, from_location: e.target.value})} /><br/><br/>
      <input placeholder="To" onChange={e => setForm({...form, to_location: e.target.value})} /><br/><br/>
      <input placeholder="Material" onChange={e => setForm({...form, material: e.target.value})} /><br/><br/>
      <input placeholder="Vehicle Type" onChange={e => setForm({...form, vehicle_type: e.target.value})} /><br/><br/>
      <input placeholder="Tonnage" onChange={e => setForm({...form, tonnage: e.target.value})} /><br/><br/>
      <input placeholder="Rate (Private)" onChange={e => setForm({...form, rate: e.target.value})} /><br/><br/>

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}