import TaskManager from "./components/TaskManager";

const App = () => {
  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2>📝 Task Manager</h2>
      <TaskManager />
    </div>
  );
};

export default App;
