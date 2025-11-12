import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Deleted.css";

function Deleted() {
  const [deletedTasks, setDeletedTasks] = useState([]);

  useEffect(() => {
    const savedDeleted = JSON.parse(localStorage.getItem("deletedTasks")) || [];
    setDeletedTasks(savedDeleted);
  }, []);

  return (
    <>
      <Navbar />
      <div className="deleted-container">
        <h2>🗑 Deleted Tasks</h2>
        {deletedTasks.length === 0 ? (
          <p className="no-task">No tasks deleted yet!</p>
        ) : (
          <ul className="deleted-list">
            {deletedTasks.map((task, index) => (
              <li key={index} className="deleted-item">
                <span>{task.name}</span>
                <p><b>Deleted on:</b> {task.deletedTime}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default Deleted;
