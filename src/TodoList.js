import React, { useState } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const handleAddTodo = () => {
    if (newTodo.trim() !== "") {
      setTodos([...todos, { text: newTodo.trim(), checked: false }]);
      setNewTodo("");
    }
  };

  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  const handleToggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].checked = !newTodos[index].checked;
    setTodos(newTodos);
  };

  return (
    <div className="app">
      <div className="card">
        {/* Header */}
        <div className="card-header">
          <h1 className="title">To-Do List</h1>
          <span className="subtitle">Stay organized ✨</span>
        </div>

        {/* Input Row */}
        <div className="input-row">
          <input
            type="text"
            className="input"
            placeholder="Add a new task..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button className="btn" onClick={handleAddTodo}>
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="list">
          {todos.map((todo, index) => (
            <li
              key={index}
              className={`item ${todo.checked ? "completed" : ""}`}
            >
              <input
                type="checkbox"
                className="checkbox"
                checked={todo.checked}
                onChange={() => handleToggleTodo(index)}
              />
              <span className="item-text">{todo.text}</span>
              <div className="actions">
                <button
                  className="icon-btn delete"
                  onClick={() => handleDeleteTodo(index)}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="card-footer">
          <span>{todos.filter((t) => !t.checked).length} tasks left</span>
          {todos.some((t) => t.checked) && (
            <button
              className="btn-ghost btn"
              onClick={() => setTodos(todos.filter((t) => !t.checked))}
            >
              Clear Completed
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoList;
