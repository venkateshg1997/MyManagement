import React, { useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "./Pagination";

export default function TaskTable({ tasks, deleteTask }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const tasksPerPage = 5;

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * tasksPerPage;
  const paginated = filtered.slice(start, start + tasksPerPage);

  return (
    <div>
      <input 
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <Link to={`/edit/${task.id}`}>Edit</Link> |{" "}
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        total={filtered.length}
        perPage={tasksPerPage}
        current={page}
        setPage={setPage}
      />
    </div>
  );
}
