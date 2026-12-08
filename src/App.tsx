import { useEffect, useState } from 'react';
import type { Todo } from './types';

import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo
} from './api';

import { AddTodo } from './components/AddTodo';
import { TodoList } from './components/TodoList';

import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Загрузка задач при открытии страницы
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const data = await fetchTodos();
        setTodos(data);
      } catch (error) {
        console.error('Ошибка загрузки:', error);
        setError('Не удалось загрузить задачи из Supabase.');
      } finally {
        setLoading(false);
      }
    };

    void loadTodos();
  }, []);

  // Добавление задачи
  const handleAdd = async (title: string): Promise<boolean> => {
    try {
      setError(null);

      await addTodo(title);

      const updatedTodos = await fetchTodos();
      setTodos(updatedTodos);

      return true;
    } catch (error) {
      console.error('Ошибка добавления:', error);
      setError('Не удалось добавить задачу.');
      return false;
    }
  };

  // Изменение статуса задачи
  const handleToggle = async (
    id: string,
    isDone: boolean
  ): Promise<void> => {
    try {
      setError(null);

      await updateTodo(id, isDone);

      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id
            ? { ...todo, is_done: isDone }
            : todo
        )
      );
    } catch (error) {
      console.error('Ошибка изменения статуса:', error);
      setError('Не удалось изменить статус задачи.');
    }
  };

  // Удаление задачи
  const handleDelete = async (id: string): Promise<void> => {
    try {
      setError(null);

      await deleteTodo(id);

      setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo.id !== id)
      );
    } catch (error) {
      console.error('Ошибка удаления:', error);
      setError('Не удалось удалить задачу.');
    }
  };

  return (
    <main className="app">
      <div className="app-container">

        <header className="app-header">
          <h1>Мои задачи</h1>
          <p>Планируй свои дела и достигай целей</p>
        </header>

        <AddTodo onAdd={handleAdd} />

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {loading ? (
          <p className="loading-message">Загрузка...</p>
        ) : error && todos.length === 0 ? null : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}

      </div>
    </main>
  );
}

export default App;