import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Пример задачи', completed: false }
  ]);
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks([tasks, { id: Date.now(), text: text.trim(), completed: false }]);
    setText('');
  }

  function toggleTask(id) {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Новая задача"
        />
        <button type="submit">Добавить</button>
      </form>
    <div>
      {tasks.map((task) => (
        <div key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />
          <span onClick={() => toggleTask(task.id)}>{task.text}</span>
          <button type="button" onClick={() => deleteTask(task.id)}>Удалить</button>
        </div>
      ))}
    </div>
    </div>
  );
}

export default App;