import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Completed.css";

function Completed() {
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    const savedCompleted = JSON.parse(localStorage.getItem("completedTasks")) || [];
    setCompletedTasks(savedCompleted);
  }, []);

  return (
    <>
      <Navbar />
      <div className="completed-container">
        <h2>✅ Completed Tasks</h2>
        {completedTasks.length === 0 ? (
          <p className="no-task">No tasks completed yet!</p>
        ) : (
          <ul className="completed-list">
            {completedTasks.map((task, index) => (
              <li key={index} className="completed-item">
                <span>{task.name}</span>
                <p><b>Completed on:</b> {task.completedTime}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default Completed;
