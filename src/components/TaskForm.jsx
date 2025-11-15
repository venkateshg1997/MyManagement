import React from "react";

export default function TaskForm({ values, handleChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="form">
      <label>
        Title:
        <input
          type="text"
          name="title"
          value={values.title}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Description:
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          required
        />
      </label>
      <button type="submit">Save</button>
    </form>
  );
}
