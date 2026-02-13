import React, { useState, useEffect } from "react";

const TodoForm = ({ addTodo, editTodo, todoToEdit, cancelEdit, calculateMaxHours }) => {
  const [input, setInput] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [duration, setDuration] = useState("");
  const [priority, setPriority] = useState("medium");
  const [error, setError] = useState("");

  useEffect(() => {
    if (todoToEdit) {
      setInput(todoToEdit.text);
      setStartDate(todoToEdit.startDate);
      setEndDate(todoToEdit.endDate);
      setDuration(todoToEdit.duration);
      setPriority(todoToEdit.priority || "medium");
    } else {
      resetForm();
    }
  }, [todoToEdit]);

  const resetForm = () => {
    setInput(""); setStartDate(""); setEndDate(""); setDuration(""); setPriority("medium"); setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input || !startDate || !endDate) {
      setError("Lütfen zorunlu alanları doldurun!");
      return;
    }

    // tarih kontrol
    if (new Date(endDate) < new Date(startDate)) {
      setError("Bitiş tarihi başlangıçtan önce olamaz!");
      return;
    }

    const maxH = calculateMaxHours(startDate, endDate);
    if (Number(duration) > maxH) {
      setError(`Süre bu tarih aralığı için maks ${maxH} saat olabilir!`);
      return;
    }

    const newTodo = { text: input, startDate, endDate, duration, priority, completed: false };

    if (todoToEdit) editTodo(todoToEdit.id, newTodo);
    else addTodo(newTodo);
    
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
      <input
        type="text"
        placeholder="Ne yapacaksın?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full p-2.5 rounded-lg border focus:ring-2 focus:ring-purple-400 outline-none transition-all"
      />
      
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-gray-500 ml-1">Başlangıç</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="p-2 border rounded-lg text-sm" />
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-gray-500 ml-1">Bitiş</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="p-2 border rounded-lg text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="number"
          placeholder="Saat (Süre)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="p-2 border rounded-lg text-sm"
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="p-2 border rounded-lg text-sm">
          <option value="high">🔴 Yüksek</option>
          <option value="medium">🟡 Orta</option>
          <option value="low">🟢 Düşük</option>
        </select>
      </div>

      {error && <p className="text-xs text-red-500 font-medium animate-bounce">{error}</p>}

      <div className="flex gap-2 pt-2">
        <button type="submit" className="flex-1 bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors">
          {todoToEdit ? "Güncelle" : "Ekle"}
        </button>
        {todoToEdit && (
          <button type="button" onClick={cancelEdit} className="px-4 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300">İptal</button>
        )}
      </div>
    </form>
  );
};

export default TodoForm;