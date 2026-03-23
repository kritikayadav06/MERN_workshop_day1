import axios from "axios";
import { useEffect, useState } from "react";

export default function Alljobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("https://jsonfakery.com/jobs")
      .then(res => {
        setJobs(res.data);
        setLoading(false);
      })
      .catch(err => console.log(err));
  }, []);

  // ✅ Loading screen
  if (loading) {
    return <h2>Loading jobs...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Jobs</h1>

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          marginBottom: "20px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />

      {/* 📦 Job List */}
      {jobs
        .filter(job =>
          job.title.toLowerCase().includes(search.toLowerCase())
        )
        .map((job, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h2>{job.title}</h2>
            <p><b>Company:</b> {job.company}</p>
            <p><b>Location:</b> {job.location}</p>
          </div>
        ))}
    </div>
  );
}