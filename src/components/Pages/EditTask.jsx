import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useForm from "../hooks/useForm";
import TaskForm from "../TaskForm";

export default function EditTask({ tasks, updateTask }) {
  const { id } = useParams();
  const task = tasks.find((t) => t.id === Number(id));
  const { values, handleChange } = useForm(task || { title: "", description: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    updateTask({ ...values, id: task.id });
    navigate("/");
  };

  return (
    <div>
      <h2>Edit Task</h2>
      <TaskForm values={values} handleChange={handleChange} onSubmit={handleSubmit} />
    </div>
  );
}
