import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [loading , setLoading ] = useState(false);
  const [error , setError] = useState(null);
  const [todos , setTodos] = useState([]);

  async function fetchAllTodos() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://dummyjson.com/todos');
      const data = await response.json();
      setTodos(data.todos);
    } catch (err) {
      setError('Error while fetching todos');
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchAllTodos();
  }, []);

  return (
    <>
      <h1>Todo List</h1>

      {loading && <p>Loading todos...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-card">
              <h3>{todo.todo}</h3>
              <p>
                Status:&nbsp;
                <span className={todo.completed ? "badge done" : "badge pending"}>
                  {todo.completed ? "Completed" : "Pending"}
                </span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
