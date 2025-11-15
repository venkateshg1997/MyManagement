import React from "react";
import TaskTable from "../TaskTable";


export default function Home({ tasks, deleteTask }) {
  return (
    <div>
      <h2>All Tasks</h2>
      <TaskTable tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}
