import { useEffect, useState } from "react";

const API_URL = "https://fynd-task2-backend-xya1.onrender.com/api/reviews";

function AdminDashboard() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReviews = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      setError("Failed to load reviews");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
    const interval = setInterval(fetchReviews, 10000); // auto-refresh every 10s
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Admin Dashboard</h2>
      <p>Total Submissions: {reviews.length}</p>

      <table border="1" cellPadding="8" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>Rating</th>
            <th>Review</th>
            <th>AI Summary</th>
            <th>Recommended Action</th>
            <th>Submitted At</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((r) => (
            <tr key={r._id}>
              <td>{r.rating}</td>
              <td>{r.review}</td>
              <td>{r.aiSummary}</td>
              <td>{r.aiAction}</td>
              <td>{new Date(r.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
