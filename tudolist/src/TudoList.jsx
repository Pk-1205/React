import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TudoList() {
  const [todos, setTodos] = useState([{ task: "simple-task", id: uuidv4(), done: false }]);
  const [newTodo, setNewTodo] = useState("");

  const addNewTask = () => {
    if (newTodo.trim() === "") return;  // prevent empty tasks
    setTodos([...todos, { task: newTodo, id: uuidv4(), done: false }]);
    setNewTodo("");
  };

  const updateTodo = (event) => {
    setNewTodo(event.target.value);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const upperCaseAll = () => {
    setTodos(todos.map((todo) => ({ ...todo, task: todo.task.toUpperCase() })));
  };

  const lowerCaseAll = () => {
    setTodos(todos.map((todo) => ({ ...todo, task: todo.task.toLowerCase() })));
  };

  const toggleCase = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          const isUpper = todo.task === todo.task.toUpperCase();
          return {
            ...todo,
            task: isUpper ? todo.task.toLowerCase() : todo.task.toUpperCase(),
          };
        }
        return todo;
      })
    );
  };

  const taskDoneBy = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            done: !todo.done,
          };
        }
        return todo;
      })
    );
  };

  const taskAllNotDone = () => {
    setTodos(todos.map((todo) => ({ ...todo, done: true })));
  };

  const taskAllDone = () => {
    setTodos(todos.map((todo) => ({ ...todo, done: false })));
  };

  return (
    <div>
      <h3>Todo Game</h3>
      <input style={{padding:"9px"}}
        type="text"
        placeholder="Add a task"
        value={newTodo}
        onChange={updateTodo}
      />
      <br /> <br />
      <button onClick={addNewTask}>Add Task</button>
      <br /> <br />
      <h3>Task List</h3>
      <ul>
        {todos.map((todo) => {
          const isUpper = todo.task === todo.task.toUpperCase();
          return (
            <li key={todo.id} style={{ marginTop: "10px" }}>
              {/* Strike-through if task is done */}
              <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>
                {todo.task}
              </span>
              <button onClick={() => toggleCase(todo.id)} style={{ marginLeft: "10px" }}>
                {isUpper ? "Lowercase" : "Uppercase"}
              </button>
              <button onClick={() => deleteTodo(todo.id)} style={{ marginLeft: "20px" }}>
                Delete
              </button>
              <button onClick={() => taskDoneBy(todo.id)} style={{ marginLeft: "10px" }}>
                {todo.done ? "Task Not Done" : "Task Done"}
              </button>
            </li>
          );
        })}
      </ul>
      <br />
      <button onClick={upperCaseAll}>UpperCase</button>
      <button onClick={lowerCaseAll} style={{ marginLeft: "10px" }}>
        LowerCase
      </button>
      <button style={{ marginLeft: "10px" }} onClick={taskAllDone}>
        Task All Done
      </button>
      <button onClick={taskAllNotDone} style={{ marginLeft: "10px" }}>
        Task All Not Done
      </button>
    </div>
  );
}
