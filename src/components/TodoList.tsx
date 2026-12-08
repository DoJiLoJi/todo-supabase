import type { Todo } from '../types';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string, isDone: boolean) => void;
  onDelete: (id: string) => void;
}

export function TodoList({
  todos,
  onToggle,
  onDelete
}: TodoListProps) {
  if (todos.length === 0) {
    return <p className="empty-message">Пока задач нет. Добавьте первую!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}