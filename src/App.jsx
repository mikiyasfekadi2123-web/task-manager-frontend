import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  // አዲስ ተግባር ለመጨመር
  const handleAddTask = () => {
    if (!taskInput.trim()) return; // ባዶ ከሆነ ምንም አያደርግም

    const newTask = {
      id: Date.now(),
      title: taskInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput(""); // input field-ን ባዶ ማድረግ
  };

  // የተግባሩን ሁኔታ (Completed) ለመቀየር
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // ተግባር ለመሰረዝ
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <header className="w-full max-w-md text-center my-6">
        <h1 className="text-4xl font-bold text-[#1f3864]">TaskFlow</h1>
      </header>

      <main className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#1f3864]"
            placeholder="Enter a new task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button
            onClick={handleAddTask}
            className="bg-[#1f3864] text-white px-4 py-2 rounded font-semibold hover:opacity-90"
          >
            Add Task
          </button>
        </div>

        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">
            No tasks yet. Add one above.
          </p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between p-3 border-b border-gray-100"
              >
                <span
                  className={`flex-1 ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-[#222222]"
                  }`}
                >
                  {task.title}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className="bg-[#e8b84b] text-[#1f3864] text-sm px-3 py-1 rounded font-medium hover:opacity-90"
                  >
                    Complete
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-600 text-white text-sm px-3 py-1 rounded font-medium hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default App;
