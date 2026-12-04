import { useEffect, useRef, useState } from "react";
import {
  PRIORITIES,
  PRIORITY_LABELS,
  formatDueDate,
  isOverdue,
} from "../taskModel.js";

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function Todo(props) {
  const [isEditing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [newPriority, setNewPriority] = useState("medium");

  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);

  const wasEditing = usePrevious(isEditing);
  const overdue = isOverdue(props);

  function startEditing() {
    setNewName(props.name);
    setNewDueDate(props.dueDate);
    setNewPriority(props.priority);
    setEditing(true);
  }

  // NOTE: As written, this function has a bug: it doesn't prevent the user
  // from submitting an empty form. This is left as an exercise for developers
  // working through MDN's React tutorial.
  function handleSubmit(event) {
    event.preventDefault();
    props.editTask(props.id, {
      name: newName,
      dueDate: newDueDate,
      priority: newPriority,
    });
    setNewName("");
    setNewDueDate("");
    setNewPriority("medium");
    setEditing(false);
  }

  const editingTemplate = (
    <form className="stack-small" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="todo-label" htmlFor={`${props.id}-name`}>
          New name for {props.name}
        </label>
        <input
          id={`${props.id}-name`}
          className="todo-text"
          type="text"
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          ref={editFieldRef}
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="todo-label" htmlFor={`${props.id}-priority`}>
            Priority for {props.name}
          </label>
          <select
            id={`${props.id}-priority`}
            className="field"
            value={newPriority}
            onChange={(event) => setNewPriority(event.target.value)}
          >
            {PRIORITIES.map((level) => (
              <option key={level} value={level}>
                {PRIORITY_LABELS[level]}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="todo-label" htmlFor={`${props.id}-due`}>
            Due date for {props.name}
          </label>
          <input
            id={`${props.id}-due`}
            className="field"
            type="date"
            value={newDueDate}
            onChange={(event) => setNewDueDate(event.target.value)}
          />
        </div>
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn todo-cancel"
          onClick={() => setEditing(false)}
        >
          Cancel
          <span className="visually-hidden">renaming {props.name}</span>
        </button>
        <button type="submit" className="btn btn__primary todo-edit">
          Save
          <span className="visually-hidden">new name for {props.name}</span>
        </button>
      </div>
    </form>
  );

  const viewTemplate = (
    <div className="stack-small">
      <div className="c-cb">
        <input
          id={props.id}
          type="checkbox"
          defaultChecked={props.completed}
          onChange={() => props.toggleTaskCompleted(props.id)}
        />
        <label className="todo-label" htmlFor={props.id}>
          {props.name}
        </label>
      </div>
      <div className="todo-meta">
        <span className={`priority-badge priority-badge--${props.priority}`}>
          {PRIORITY_LABELS[props.priority]}
        </span>
        <span className={overdue ? "todo-due todo-due--overdue" : "todo-due"}>
          {formatDueDate(props.dueDate)}
          {overdue ? <span className="todo-overdue-marker"> Overdue</span> : null}
        </span>
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={startEditing}
          ref={editButtonRef}
        >
          Edit <span className="visually-hidden">{props.name}</span>
        </button>
        <button
          type="button"
          className="btn btn__danger"
          onClick={() => props.deleteTask(props.id)}
        >
          Delete <span className="visually-hidden">{props.name}</span>
        </button>
      </div>
    </div>
  );

  useEffect(() => {
    if (!wasEditing && isEditing) {
      editFieldRef.current.focus();
    } else if (wasEditing && !isEditing) {
      editButtonRef.current.focus();
    }
  }, [wasEditing, isEditing]);

  return <li className="todo">{isEditing ? editingTemplate : viewTemplate}</li>;
}

export default Todo;
