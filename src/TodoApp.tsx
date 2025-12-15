import React, { useState, useEffect } from "react";


interface Todo {
  text: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  
  const [todos, setTodos] = useState<Todo[]>([]);

  
  const [newTodo, setNewTodo] = useState<string>("");

  
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      try {
        const parsedTodos: Todo[] = JSON.parse(savedTodos);

        
        if (Array.isArray(parsedTodos) && parsedTodos.every(todo => 'text' in todo && 'completed' in todo)) {
          setTodos(parsedTodos);
        } else {
          setTodos([]);
        }
      } catch (error) {
        console.error("Erro ao carregar as tarefas:", error);
        setTodos([]);
      }
    } else {
      setTodos([]);
    }
  }, []);

  
  const addTodo = () => {
    if (newTodo.trim()) {
      const updatedTodos = [...todos, { text: newTodo, completed: false }];
      setTodos(updatedTodos);
      setNewTodo("");
      localStorage.setItem("todos", JSON.stringify(updatedTodos)); 
    }
  };

 
  const toggleComplete = (index: number) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos)); 
  };


  const removeTodo = (index: number) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos)); 
  };

  return (
    <div className="todo-app">
      <h1>Todo List</h1>

      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Adicione um novo item"
      />

      <button onClick={addTodo}>Adicionar</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            {todo.text}
            <div>
              <button onClick={() => toggleComplete(index)}>
                {todo.completed ? "Desmarcar" : "Marcar como feito"}
              </button>
              <button onClick={() => removeTodo(index)}>Remover</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
