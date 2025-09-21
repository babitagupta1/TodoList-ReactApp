import { useState, useEffect } from "react";

export default function AddTask({ addTask, editingTask }) {
  const [title, setTitle] = useState("");

  // If editing, populate input field
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
    } else {
      setTitle("");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    addTask(trimmedTitle);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "10px" }}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task..."
        style={{
          padding: "8px",
          marginRight: "5px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      <button
        type="submit"
        style={{
          padding: "6px 12px",
          borderRadius: "4px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
        }}
      >
        {editingTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}
