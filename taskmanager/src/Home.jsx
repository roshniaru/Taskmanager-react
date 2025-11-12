import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import "./Home.css";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  
  const addToHistory = (action, name) => {
    const history = JSON.parse(localStorage.getItem("taskHistory")) || [];
    const time = new Date().toLocaleString();
    history.push({ action, name, time });
    localStorage.setItem("taskHistory", JSON.stringify(history));
  };


  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

 
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (taskInput.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = taskInput;
      setTasks(updatedTasks);
      setEditIndex(null);
      addToHistory("Edited", taskInput);
      alert("Task updated successfully!");
    } else {
      setTasks([...tasks, taskInput]);
      addToHistory("Created", taskInput); 
      alert("Task added successfully!");
    }

    setTaskInput("");
  };

  const handleDelete = (index) => {
    const deletedTask = tasks[index];
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);

 
    const deletedList = JSON.parse(localStorage.getItem("deletedTasks")) || [];
    deletedList.push({ name: deletedTask, deletedTime: new Date().toLocaleString() });
    localStorage.setItem("deletedTasks", JSON.stringify(deletedList));

    addToHistory("Deleted", deletedTask); 
    alert("Task deleted!");
  };


  const handleEdit = (index) => {
    setTaskInput(tasks[index]);
    setEditIndex(index);
  };


  const handleComplete = (index) => {
    const completedTask = tasks[index];
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);

  
    const completedList = JSON.parse(localStorage.getItem("completedTasks")) || [];
    completedList.push({ name: completedTask, completedTime: new Date().toLocaleString() });
    localStorage.setItem("completedTasks", JSON.stringify(completedList));

    addToHistory("Completed", completedTask); 
    alert("✅ Task marked as completed!");
  };

  return (
    <>
      <Navbar />
      <div className="home-container">
        <h2>My Tasks</h2>

        <div className="task-input">
          <input
            type="text"
            placeholder="Enter your task"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button onClick={handleAddTask}>
            {editIndex !== null ? "Update Task" : "Add Task"}
          </button>
        </div>

        <ul className="task-list">
          {tasks.length === 0 ? (
            <p className="no-task">No tasks added yet!</p>
          ) : (
            tasks.map((task, index) => (
              <li key={index} className="task-item">
                <span>{task}</span>
                <div className="task-actions">
                  <button className="edit-btn" onClick={() => handleEdit(index)}>
                    Edit
                  </button>
                  <button className="complete-btn" onClick={() => handleComplete(index)}>
                    Complete
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(index)}>
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </>
  );
}

export default Home;
