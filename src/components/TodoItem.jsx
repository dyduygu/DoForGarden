import React from "react";

const TodoItem = ({ todo, toggleComplete, removeTodo, startEdit }) => {
  // önceliklendirme
  const priorityClass =
    todo.priority === "high"
        ? "bg-red-200"
        : todo.priority === "medium"
        ? "bg-yellow-200"
        : "bg-green-200";


  return (
    <div
      className={`flex flex-col p-3 rounded-xl mb-2 shadow hover:bg-gray-100 transition duration-200 ${priorityClass}`}
    >
      <div className="flex justify-between items-center">
        <span
          onClick={() => toggleComplete(todo.id)}
          className={`flex-1 cursor-pointer select-none ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => startEdit(todo)}
            className="text-yellow-500 hover:text-yellow-700 font-semibold transition"
          >
            Düzenle
          </button>
          <button
            onClick={() => removeTodo(todo.id)}
            className="text-red-500 hover:text-red-700 font-semibold transition"
          >
            Sil
          </button>
        </div>
      </div>

      <div className="text-sm text-gray-500 mt-1 flex flex-col gap-1">
        <span>Başlangıç: {todo.startDate || "-"}</span>
        <span>Bitiş: {todo.endDate || "-"}</span>
        <span>Tahmini süre: {todo.duration || "-"} saat</span>
        <span>Öncelik: {todo.priority || "-"}</span>
      </div>

      <div className="mt-2 w-full bg-gray-300 h-2 rounded-full">
        <div
          className={`h-2 rounded-full bg-green-500 transition-all`}
          style={{ width: todo.completed ? "100%" : "0%" }}
        ></div>
      </div>
    </div>
  );
};

export default TodoItem;
