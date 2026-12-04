export const PRIORITIES = ["low", "medium", "high"];

export const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export function todayIso(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isoDaysFromToday(offset, date = new Date()) {
  const next = new Date(date);
  next.setDate(next.getDate() + offset);
  return todayIso(next);
}

export function isOverdue(task, today = todayIso()) {
  return task.dueDate !== "" && task.dueDate < today && !task.completed;
}

export function formatDueDate(iso) {
  if (!iso) {
    return "No date";
  }
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
