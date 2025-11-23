export default function TaskList({ tasks, onEdit, onDelete }) {
  return (
    <div>
      <h2>Tasks</h2>
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="6">No tasks found</td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.dueDate}</td>
                <td>{task.status}</td>
                <td>{task.description}</td>
                <td>
                  <button className="action-btn edit-btn" onClick={() => onEdit(task)}>Edit</button>
                  <button className="action-btn delete-btn" onClick={() => onDelete(task.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
