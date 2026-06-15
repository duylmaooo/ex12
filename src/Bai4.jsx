import { useState } from "react";

function Bai4() {
  const [source, setSource] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (source.trim() === "") return;

    setTodos([...todos, source]);
    setSource("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <div>
        <input
          type="text"
          placeholder="Please input a Task"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />

        <button onClick={addTodo}>
          Add Todo
        </button>
      </div>

      <div>
        <h3>Todo List</h3>

        {todos.map((todo, index) => (
          <div key={index}>
            {todo}
            <button onClick={() => deleteTodo(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bai4;