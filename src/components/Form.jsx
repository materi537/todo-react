import { useState } from "react";
import { PRIORITIES, PRIORITY_LABELS } from "../taskModel.js";

function Form(props) {
  const [name, setName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");

  // NOTE: As written, this function has a bug: it doesn't prevent the user
  // from submitting an empty form. This is left as an exercise for developers
  // working through MDN's React tutorial.
  function handleSubmit(event) {
    event.preventDefault();
    props.addTask({ name, dueDate, priority });
    setName("");
    setDueDate("");
    setPriority("medium");
  }

  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-input" className="label__lg">
          What needs to be done?
        </label>
      </h2>

      <input
        type="text"
        id="new-todo-input"
        className="input input__lg"
        name="text"
        autoComplete="off"
        value={name}
        onChange={handleChange}
      />
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="new-todo-priority" className="field-label">
            Priority
          </label>
          <select
            id="new-todo-priority"
            className="field"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          >
            {PRIORITIES.map((level) => (
              <option key={level} value={level}>
                {PRIORITY_LABELS[level]}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="new-todo-due" className="field-label">
            Due date
          </label>
          <input
            type="date"
            id="new-todo-due"
            className="field"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        </div>
      </div>
      <button type="submit" className="btn btn__primary btn__lg">
        Add
      </button>
    </form>
  );
}

export default Form;
