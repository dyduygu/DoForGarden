import React, { useState, useEffect } from "react";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [todoToEdit, setTodoToEdit] = useState(null);
  const [filter, setFilter] = useState("all");

  // tarayıcı hasfızasından veri çekme
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) setTodos(JSON.parse(stored));
  }, []);

  // veri kaydı
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const calculateMaxHours = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    return diffTime < 0 ? 0 : Math.floor(diffTime / (1000 * 60 * 60 * 24) + 1) * 24;
  };

  // saat hesaplama mantığı
  const activeTodosCount = todos.filter(t => !t.completed).length;
  const isVictory = todos.length > 0 && todos.every(t => t.completed);

  return (
    <div className="min-h-screen w-full  flex justify-center overflow-x-hidden relative">
      
      {/* arka plan */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        
        {/* güneş */}
        <div className={`sun-element ${isVictory ? 'sun-visible' : 'sun-hidden'}`} />

        {/* bulut */}
        {[...Array(activeTodosCount)].map((_, i) => (
          <div 
            key={i} 
            className="distinct-cloud" 
            style={{ 
              top: `${(i * 18) % 45 + 5}%`, 
              animationDuration: `${30 + (i % 3) * 10}s`, 
              animationDelay: `${i * -4}s`,
              opacity: 0.9
            }} 
          >
            <div className="cloud-puf cp-1"></div>
            <div className="cloud-puf cp-2"></div>
            <div className="cloud-puf cp-3"></div>
          </div>
        ))}

        {/* bahçe */}
        <div className="absolute bottom-0 w-full h-[250px]">
          <div className="fixed-grass-base" />
          
          {/* çiçek */}
          {[...Array(10)].map((_, i) => {
            const randomHeight = 140 + Math.random() * 50;
            const randomLeft = (i * 10) + 2; 
            const randomTilt = Math.floor(Math.random() * 20) - 10; 
            
            return (
              <div 
                key={i} 
                className={`flower-container ${isVictory ? 'flower-open' : 'flower-closed'}`} 
                style={{ 
                  left: `${randomLeft}%`, 
                  height: `${randomHeight}px`,
                  zIndex: Math.floor(randomHeight),
                  transform: `rotate(${randomTilt}deg)`,
                  transformOrigin: "bottom center"
                }}
              >
                <div className="flower-stem"></div>
                <div className="flower-head">
                  <div className="petal l-1"></div>
                  <div className="petal l-2"></div>
                  <div className="petal l-3"></div>
                  <div className="petal l-4"></div>
                  <div className="petal l-5"></div>
                  <div className="petal l-6"></div>
                  <div className="flower-center-white"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-50 flex flex-col items-center pt-12 px-4 w-full">
        <div className="max-w-2xl w-full bg-white/75 backdrop-blur-2xl border-2 border-white/80 rounded-[3.5rem] shadow-2xl p-12 mb-10">
          
          <h1 className="text-4xl font-light mb-12 text-center text-gray-700 tracking-[0.2em] uppercase">
            Garden List
          </h1>
          
          {/* form*/}
          <div className="mb-12">
            <TodoForm 
              addTodo={(todo) => setTodos([{ id: Date.now(), ...todo }, ...todos])} 
              editTodo={(id, updated) => {
                setTodos(todos.map(t => t.id === id ? { ...t, ...updated } : t));
                setTodoToEdit(null);
              }}
              todoToEdit={todoToEdit}
              cancelEdit={() => setTodoToEdit(null)}
              calculateMaxHours={calculateMaxHours}
            />
          </div>

          {/* filtre */}
          <div className="flex justify-center gap-4 mb-10">
            {["all", "active", "completed"].map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f)} 
                className={`px-8 py-2.5 rounded-full text-sm font-light transition-all duration-500 ${
                  filter === f 
                  ? "bg-white shadow-md text-gray-900 scale-105" 
                  : "bg-white/20 text-gray-500 hover:bg-white/40"
                }`}
              >
                {f === "all" ? "Hepsi" : f === "active" ? "Aktif" : "Biten"}
              </button>
            ))}
          </div>

          {/* görev listeeleme */}
          <div className="space-y-6 max-h-[500px] overflow-y-auto custom-scrollbar pr-3">
            {todos
              .filter(t => filter === "all" ? true : filter === "active" ? !t.completed : t.completed)
              .map(todo => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  toggleComplete={(id) => setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))}
                  removeTodo={(id) => setTodos(todos.filter(t => t.id !== id))}
                  startEdit={(t) => setTodoToEdit(t)}
                />
              ))
            }
            {todos.length === 0 && (
              <p className="text-center text-gray-400 italic py-10 font-light">Bahçen ekilmeyi bekliyor...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;