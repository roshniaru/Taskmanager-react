import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./History.css";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("taskHistory")) || [];
    setHistory(savedHistory.reverse()); 
  }, []);

  return (
    <>
      <Navbar />
      <div className="history-container">
        <h2>📜 Task History</h2>
        {history.length === 0 ? (
          <p className="no-history">No history yet!</p>
        ) : (
          <ul className="history-list">
            {history.map((item, index) => (
              <li
                key={index}
                className={`history-item ${item.action.toLowerCase()}`}
              >
                <span className="task-name">{item.name}</span>
                <span className="action">{item.action}</span>
                <span className="time">{item.time}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default History;
