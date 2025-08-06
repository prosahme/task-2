import React from "react";
import TaskCard from "../components/TaskCard";

const Tasks = () => {
  const tasks = [
    { title: "Finish Quran Memorization", dueDate: "2025-08-10" },
    { title: "Pray Tahajjud", dueDate: "2025-08-07" },
    { title: "Attend Islamic Seminar", dueDate: "2025-08-15" },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      <h2>My Tasks</h2>
      {tasks.map((task, index) => (
        <TaskCard key={index} title={task.title} dueDate={task.dueDate} />
      ))}
    </div>
  );
};

export default Tasks;
