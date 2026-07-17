import { useState } from 'react';
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import '../components/app.css'; 

function Practice() {
  // 1. State for the list of todos
  const [todos, setTodos] = useState([]);
  // 2. State for the current text in the input box
  const [inputValue, setInputValue] = useState("");
  // 3. State for editing mode
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const deleteTodo = (id) => {
    const updated = todos.filter(todo => todo.id !== id);
    setTodos(updated);
  };

  const toggleComplete = (id) => {
    const updated = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodos(updated);
  };

  const startEdit = (id) => {
    const todo = todos.find(t => t.id === id);
    setEditingId(id);
    setEditValue(todo.text);
  };

  const saveEdit = () => {
    const updated = todos.map(todo => {
      if (todo.id === editingId) {
        return { ...todo, text: editValue };
      }
      return todo;
    });
    setTodos(updated);
    setEditingId(null);
    setEditValue("");
  };


  const today = new Date().toLocaleDateString('en-CA');

  const addTodo = () => {
    if (inputValue.trim() !== "") {
      const newTodo = { id: Date.now(), text: inputValue, isCompleted: false };
      setTodos([...todos, newTodo]);
      setInputValue("");
    }
  };

  return (
    <div className='group'>
      <h1 className='main-title'> To-do List </h1>
      
      <div className='todo-container'>
        <h1 className='cursive-font'>Awesome Todo List</h1>
        <p className='cursive-font'>Date: {today}</p>
        
        <div className='input-group'>
          <input 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            placeholder="Add a task..." 
            className='task-input' 
          />
          <button onClick={addTodo} className='add-btn'>Add</button>
        </div>

        <ul className='todo-list'>
          {todos.map(todo => (
            <li key={todo.id} className='todo-item'>
              <div className='todo-left'>
                <input 
                  type="checkbox" 
                  className='checkbox-input' 
                  name="todo" 
                  id={todo.id} 
                  checked={todo.isCompleted} 
                  onChange={() => toggleComplete(todo.id)} 
                />
                {editingId === todo.id ? (
                  <input 
                    value={editValue} 
                    onChange={(e) => setEditValue(e.target.value)} 
                    className='edit-input' 
                  />
                ) : (
                  <label 
                    htmlFor={todo.id} 
                    className={`todo-label ${todo.isCompleted ? 'completed' : ''}`}
                  >
                    {todo.text}
                  </label>
                )}
              </div>
              
              <div className='todo-actions'>
                {editingId === todo.id ? (
                  <button onClick={saveEdit} className='save-btn'>Save</button>
                ) : (
                  <FaEdit 
                    onClick={() => startEdit(todo.id)} 
                    className='icon-edit' 
                  />
                )}
                <MdDeleteForever 
                  onClick={() => deleteTodo(todo.id)} 
                  className='icon-delete' 
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <footer>
        <p className='footer-text'>
          Made by <a href="https://github.com/Israel122-lab" target="_blank" rel="noopener noreferrer" className='footer-link'>Israel Olajide</a>
        </p>
      </footer>
    </div>
  );
}

export default Practice;
