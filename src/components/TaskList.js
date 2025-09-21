export default function TaskList({ tasks, deleteTask, editTask }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          {task.Title}
          <button onClick={() => editTask(task)}>Edit</button>
          <button onClick={() => deleteTask(task.Id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
