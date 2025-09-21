import React, { useState, useEffect } from "react";
import axios from "axios";
import AddTask from "./components/AddTask";


export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null); // task object being edited
  const apiUrl = "https://localhost:7291/api/Task"; // Your API

  // Fetch tasks from API
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(apiUrl);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  // Add new task
  const addTask = async (title) => {
    try {
      await axios.post(apiUrl, {
        title: title,
        description: "",
        isCompleted: false,
      });
      fetchTasks();
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // Start editing a task
  const startEdit = (task) => {
    setEditingTask(task);
  };

  // Update existing task
  const updateTask = async (title) => {
    try {
      await axios.put(`${apiUrl}/${editingTask.id}`, {
        ...editingTask,
        title: title,
      });
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${apiUrl}/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Todo List with API</h1>

      <AddTask
        addTask={editingTask ? updateTask : addTask}
        editingTask={editingTask}
      />

      <ul style={{ marginTop: 20 }}>
        {tasks.length === 0 && <li>No tasks yet</li>}
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: 8 }}>
            {task.title}
            <button
              onClick={() => startEdit(task)}
              style={{ marginLeft: 10 }}
            >
              Edit
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: 5 }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
