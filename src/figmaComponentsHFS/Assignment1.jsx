// import React from 'react'

// function Assignment1() {
//   return (
//     <div>
//       <div class="sidenav">
//         <a>My Day</a>
//         <a>Important</a>
//         <a>Tasks</a>
//       </div>
//       <div class ="main">
//         <h1>My Day</h1>
//         <h5>Today</h5>
//       </div>
//     </div>
//   )
// }

// export default Assignment1

import React, { useState } from "react";
import "./App.css"

const AppJs = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Meeting", completed: true },
    { id: 2, title: "Chemistry Exam", completed: false },
    { id: 3, title: "Test", completed: true },
  ]);

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>Project To-Do</h2>
        <ul>
          <li className="active"><i className="fas fa-cog"></i> My Day</li>
          <li><i className="fas fa-star"></i> Important</li>
          <li><i className="fas fa-briefcase"></i> Tasks</li>
        </ul>
      </aside>

      <main className="main-content">
        <div className="header">
          <h1>My Day</h1>
          <p>Today</p>
        </div>

        <div className="tasks">
          {tasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="task-left">
                <span className={`star ${task.completed ? 'checked' : ''}`}>★</span>
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleComplete(task.id)} 
                />
                <span className={`task-title ${task.completed ? 'done' : ''}`}>
                  {task.title}
                </span>
              </div>

              <div className="task-actions">
                <button className="view"><i className="fas fa-eye"></i></button>
                <button className="edit"><i className="fas fa-pen"></i></button>
                <button className="delete" onClick={() => deleteTask(task.id)}><i className="fas fa-trash"></i></button>
              </div>
            </div>
          ))}
        </div>

        <button className="add-task"><i className="fas fa-plus"></i></button>
      </main>
    </div>
  );
};

// export default App;
