import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateOrUpdate = async (taskData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
        setEditingTask(null);
      } else {
        await createTask(taskData);
      }
      await loadTasks();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await loadTasks();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
  <div className="container">
    <h1>Student Task Tracker</h1>
    {error && (
      <p style={{ color: "red" }}>
        Error: {error}
      </p>
    )}
    <TaskForm onSubmit={handleCreateOrUpdate} initialData={editingTask} />
    <hr />
    <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
  </div>
);

}

export default App;
