import { useState, useEffect } from "react";

export default function Tasks() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (i) => {
    const updated = [...tasks];
    updated[i].done = !updated[i].done;
    setTasks(updated);
  };

  const deleteTask = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  return (
    <div className="page max-w-md mx-auto mt-10">
      <div className="card bg-white/70 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-teal-600 mb-4">
          Tasks
        </h2>

        <div className="flex gap-2">
          <input
            className="flex-1 p-2 rounded-xl border border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="New task..."
          />
          <button
            onClick={addTask}
            className="bg-teal-500 text-white px-4 rounded-xl hover:bg-teal-600 transition"
          >
            Add
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {tasks.map((t, i) => (
            <div
              key={i}
              className={`flex justify-between items-center p-3 rounded-xl transition ${
                t.done
                  ? "bg-teal-200 line-through"
                  : "bg-white hover:scale-[1.02]"
              }`}
            >
              <span onClick={() => toggleTask(i)} className="cursor-pointer">
                {t.text}
              </span>

              <button
                onClick={() => deleteTask(i)}
                className="text-red-500"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}