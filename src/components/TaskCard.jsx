import React from "react";
import "./TaskCard.css";

const TaskCard = ({ title, dueDate }) => {
  return (
    <div className="task-card">
      <h3>{title}</h3>
      <p>
        <strong>Due:</strong> {dueDate}
      </p>
    </div>
  );
};

export default TaskCard;
