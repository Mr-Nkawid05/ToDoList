import React, { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  Circle,
} from "lucide-react";

function ToDoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Prendre le petit-déjeuner", completed: false },
    { id: 2, text: "Prendre une douche", completed: false },
    { id: 3, text: "Promener le chien", completed: true },
    { id: 4, text: "continuer React wilfried", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {}, []);

  const saveTasks = (updatedTasks) => {
    setTasks(updatedTasks);
  };

  const handleInputChange = (event) => {
    setNewTask(event.target.value);
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      addTask();
    }
  };

  const addTask = () => {
    if (newTask.trim() !== "") {
      const newTaskObj = {
        id: Date.now(),
        text: newTask.trim(),
        completed: false,
      };
      saveTasks([...tasks, newTaskObj]);
      setNewTask("");
    }
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    saveTasks(updatedTasks);
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks(updatedTasks);
  };

  const moveTaskUp = (index) => {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      saveTasks(updatedTasks);
    }
  };

  const moveTaskDown = (index) => {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      saveTasks(updatedTasks);
    }
  };

  const clearCompleted = () => {
    const updatedTasks = tasks.filter((task) => !task.completed);
    saveTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Liste de Tâches
          </h1>
          <p className="text-gray-600">Organise toi wilfried</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Tâches actives</span>
              <span className="text-2xl font-bold text-[#fb8d75]">
                {activeCount}
              </span>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Terminées</span>
              <span className="text-2xl font-bold text-[#000]">
                {completedCount}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Ajouter une nouvelle tâche..."
              value={newTask}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className="flex-1 px-4 py-3 border border-[#000] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
            <button
              onClick={addTask}
              className="px-6 py-3 bg-[#00755e] text-white rounded-lg hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 flex items-center gap-2 font-medium shadow-lg"
            >
              <Plus size={20} />
              Ajouter
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-100">
            {["all", "active", "completed"].map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  filter === filterType
                    ? "bg-[#f2fedc] text-black shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {filterType === "all"
                  ? "Toutes"
                  : filterType === "active"
                  ? "Actives"
                  : "Terminées"}
              </button>
            ))}
          </div>
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="px-4 py-2 text-red-600 hover:text-red-700 text-sm font-medium transition-colors duration-200"
            >
              Supprimer les terminées
            </button>
          )}
        </div>

        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="text-gray-400 mb-2">
                {filter === "all" ? "🎉" : filter === "active" ? "✨" : "🎯"}
              </div>
              <p className="text-gray-500">
                {filter === "all"
                  ? "Aucune tâche pour le moment"
                  : filter === "active"
                  ? "Toutes les tâches sont terminées !"
                  : "Aucune tâche terminée"}
              </p>
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <div
                key={task.id}
                className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 ${
                  task.completed ? "opacity-75" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-400 hover:text-blue-500 transition-colors duration-200" />
                    )}
                  </button>

                  <span
                    className={`flex-1 text-gray-800 ${
                      task.completed ? "line-through text-gray-500" : ""
                    }`}
                  >
                    {task.text}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveTaskUp(index)}
                      disabled={index === 0}
                      className="p-2 text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                      <ChevronUp size={18} />
                    </button>
                    <button
                      onClick={() => moveTaskDown(index)}
                      disabled={index === filteredTasks.length - 1}
                      className="p-2 text-gray-400 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                      <ChevronDown size={18} />
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {tasks.length > 0 && (
          <div className="mt-8 text-center text-gray-500 text-sm">
            {tasks.length} tâche{tasks.length > 1 ? "s" : ""} au total
          </div>
        )}
      </div>
    </div>
  );
}
// hello wilfried j'ai fork ton projet install tailwind aussi 
export default ToDoList;
