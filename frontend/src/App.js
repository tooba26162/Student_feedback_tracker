import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  // Fetch feedback from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/feedback")
      .then(res => res.json())
      .then(data => setFeedbacks(data))
      .catch(err => console.log(err));
  }, []);

  const submitFeedback = async (e) => {
    e.preventDefault();

    const feedback = { name, message };

    await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(feedback)
    });

    setFeedbacks([...feedbacks, feedback]);
    setName("");
    setMessage("");
  };

  return (
    <div className="container">
      <h2>Student Feedback Tracker</h2>

      <form onSubmit={submitFeedback}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Enter your feedback"
          value={message}
          required
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>

        <button type="submit">Submit Feedback</button>
      </form>

      <h3>Feedback List</h3>
      {feedbacks.map((fb, index) => (
        <div key={index} className="feedback">
          <strong>{fb.name}</strong>
          <p>{fb.message}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
