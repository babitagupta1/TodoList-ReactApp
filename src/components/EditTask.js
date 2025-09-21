import { useState } from "react";

export default function EditTask({ task, updateTask, closeEdit }) {
  const [title, setTitle] = useState(task.Title);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;  // Prevent empty update
    updateTask({ ...task, Title: trimmedTitle });
    closeEdit();
  };

  return (
    <div className="edit-modal" style={{ marginBottom: "10px" }}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px", marginRight: "5px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          style={{ padding: "6px 12px", borderRadius: "4px", backgroundColor: "#4caf50", color: "white", border: "none" }}
        >
          Update
        </button>
        <button
          type="button"
          onClick={closeEdit}
          style={{ padding: "6px 12px", borderRadius: "4px", backgroundColor: "#e6190a", color: "white", border: "none", marginLeft: "5px" }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}
