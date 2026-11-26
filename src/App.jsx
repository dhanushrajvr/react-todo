import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState('');
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem('tasks')) || [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function handleInputChange(event) {
    setInputValue(event.target.value);
  }

  function addTask() {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, {task: inputValue.trim(), completed: false}]);
      setInputValue('');
    }
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((task, i) => i !== index);
    setTasks(updatedTasks);
  }

  function toggleTask(index) {
    setTasks(
      tasks.map((item, i) =>
        i === index ? { ...item, completed: !item.completed } : item
      )
    );
  }

  return (
    <div className="App">
      <h1 className="text-2xl font-bold Title">Todo List 📝</h1>

      <div className="AddTask" data-theme="light">
        <input type="text" placeholder="Add a new task" className="input w-full" value={inputValue} onChange={handleInputChange} />
        <button className="btn btn-primary" onClick={addTask}>
          Add
        </button>
      </div>

      <div className="TaskList">
        {tasks.length === 0 ? (
          <p>No tasks to display</p>
        ) : (
          <ul>
            {tasks.map((task, index) => (
              <li className="Task" key={index}>
                <div onClick={() => toggleTask(index)}>
                  {task.completed ? (
                    <span padding="5">✔️</span>
                  ) : (
                    <span padding="5">⭕</span>
                  )}

                  <span className={task.completed ? "line-through opacity-50" : ""}>
                    {task.task}
                  </span>
                </div>

                <button className="btn btn-error" onClick={() => deleteTask(index)}>
                  X
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
