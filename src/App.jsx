import { useState, useRef, useEffect } from "react";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";
import { nanoid } from "nanoid";
import { isOverdue, todayIso } from "./taskModel.js";

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

const STATUS_FILTERS = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};

const PRIORITY_FILTERS = {
  Any: () => true,
  High: (task) => task.priority === "high",
  Medium: (task) => task.priority === "medium",
  Low: (task) => task.priority === "low",
};

function dueFilters(today) {
  return {
    "Any date": () => true,
    Overdue: (task) => isOverdue(task, today),
    Today: (task) => task.dueDate === today,
    Upcoming: (task) => task.dueDate !== "" && task.dueDate > today,
    "No date": (task) => task.dueDate === "",
  };
}

const STATUS_NAMES = Object.keys(STATUS_FILTERS);
const PRIORITY_NAMES = Object.keys(PRIORITY_FILTERS);

function FilterGroup({ id, label, names, pressedName, setFilter }) {
  return (
    <div className="filter-group">
      <p id={id} className="filter-group-label">
        {label}
      </p>
      <div className="filters btn-group" role="group" aria-labelledby={id}>
        {names.map((name) => (
          <FilterButton
            key={name}
            name={name}
            isPressed={name === pressedName}
            setFilter={setFilter}
          />
        ))}
      </div>
    </div>
  );
}

function App(props) {
  const [tasks, setTasks] = useState(props.tasks);
  const [filter, setFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("Any");
  const [dueFilter, setDueFilter] = useState("Any date");

  function toggleTaskCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      // if this task has the same ID as the edited task
      if (id === task.id) {
        // use object spread to make a new obkect
        // whose `completed` prop has been inverted
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function deleteTask(id) {
    const remainingTasks = tasks.filter((task) => id !== task.id);
    setTasks(remainingTasks);
  }

  function editTask(id, { name, dueDate, priority }) {
    const editedTaskList = tasks.map((task) => {
      // if this task has the same ID as the edited task
      if (id === task.id) {
        // Copy the task and update its name, due date, and priority
        return { ...task, name, dueDate, priority };
      }
      // Return the original task if it's not the edited task
      return task;
    });
    setTasks(editedTaskList);
  }

  const today = todayIso();
  const dueFilterMap = dueFilters(today);

  const taskList = tasks
    ?.filter(STATUS_FILTERS[filter])
    .filter(PRIORITY_FILTERS[priorityFilter])
    .filter(dueFilterMap[dueFilter])
    .map((task) => (
      <Todo
        id={task.id}
        name={task.name}
        completed={task.completed}
        dueDate={task.dueDate}
        priority={task.priority}
        key={task.id}
        toggleTaskCompleted={toggleTaskCompleted}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    ));

  function addTask({ name, dueDate, priority }) {
    const newTask = {
      id: "todo-" + nanoid(),
      name,
      completed: false,
      dueDate,
      priority,
    };
    setTasks([...tasks, newTask]);
  }

  const tasksNoun = taskList.length !== 1 ? "tasks" : "task";
  const headingText = `${taskList.length} ${tasksNoun} remaining`;

  const listHeadingRef = useRef(null);
  const prevTaskLength = usePrevious(tasks.length);

  useEffect(() => {
    if (tasks.length < prevTaskLength) {
      listHeadingRef.current.focus();
    }
  }, [tasks.length, prevTaskLength]);

  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic</h1>
      <Form addTask={addTask} />
      <div className="filter-groups stack-exception">
        <FilterGroup
          id="status-filter-label"
          label="Show"
          names={STATUS_NAMES}
          pressedName={filter}
          setFilter={setFilter}
        />
        <FilterGroup
          id="priority-filter-label"
          label="Priority"
          names={PRIORITY_NAMES}
          pressedName={priorityFilter}
          setFilter={setPriorityFilter}
        />
        <FilterGroup
          id="due-filter-label"
          label="Due"
          names={Object.keys(dueFilterMap)}
          pressedName={dueFilter}
          setFilter={setDueFilter}
        />
      </div>
      <h2 id="list-heading" tabIndex="-1" ref={listHeadingRef}>
        {headingText}
      </h2>
      <ul
        aria-labelledby="list-heading"
        className="todo-list stack-large stack-exception"
        role="list"
      >
        {taskList}
      </ul>
    </div>
  );
}

export default App;
