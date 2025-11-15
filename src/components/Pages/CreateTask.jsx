import React from "react";
import { useNavigate } from "react-router-dom";
import useForm from "../hooks/useForm";
import TaskForm from "../TaskForm";

export default function CreateTask({ addTask }) {
  const { values, handleChange, resetForm } = useForm({ title: "", description: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(values);
    resetForm();
    navigate("/");
  };

  return (
    <div>
      <h2>Create Task</h2>
      <TaskForm values={values} handleChange={handleChange} onSubmit={handleSubmit} />
    </div>
  );
}
