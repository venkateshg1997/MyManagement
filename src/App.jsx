import React, { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./components/Pages/Home";
import CreateTask from "./components/Pages/CreateTask";
import EditTask from "./components/Pages/EditTask";

import Login from "./components/Pages/Login";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load tasks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);

    const auth = localStorage.getItem("auth") === "true";
    setIsAuthenticated(auth);
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks([...tasks, { ...task, id: Date.now() }]);
  const updateTask = (updated) =>
    setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem("auth", "true");
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem("auth", "false");
  };

  return (
    <div className="container">
      {!isAuthenticated ? (
        <Routes>
          <Route path="*" element={<Login login={login} />} />
        </Routes>
      ) : (
        <>
          <nav>
            <Link to="/">Home</Link> | <Link to="/create">Create Task</Link> |{" "}
            <button onClick={logout}>Logout</button>
          </nav>

          <Routes>
            <Route path="/" element={<Home tasks={tasks} deleteTask={deleteTask} />} />
            <Route path="/create" element={<CreateTask addTask={addTask} />} />
            <Route path="/edit/:id" element={<EditTask tasks={tasks} updateTask={updateTask} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </>
      )}
    </div>
  );
}
