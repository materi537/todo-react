import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { isoDaysFromToday } from "./taskModel.js";

// eslint-disable-next-line react-refresh/only-export-components
const DATA = [
  { id: "todo-0", name: "Eat", completed: true, priority: "medium", dueDate: "" },
  {
    id: "todo-1",
    name: "Sleep",
    completed: false,
    priority: "high",
    dueDate: isoDaysFromToday(-1),
  },
  {
    id: "todo-2",
    name: "Repeat",
    completed: false,
    priority: "low",
    dueDate: isoDaysFromToday(0),
  },
  {
    id: "todo-3",
    name: "Stretch",
    completed: false,
    priority: "medium",
    dueDate: isoDaysFromToday(3),
  },
];

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App tasks={DATA} />
  </React.StrictMode>,
);
