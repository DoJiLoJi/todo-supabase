import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, isDone: boolean) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({
  todo,
  onToggle,
  onDelete
}: TodoItemProps) {
  return (
    <li className={`todo-item ${todo.is_done ? 'completed' : ''}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.is_done}
          onChange={(event) =>
            onToggle(todo.id, event.target.checked)
          }
        />

        <span>{todo.title}</span>
      </label>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(todo.id)}
      >
        Удалить
      </button>
    </li>
  );
}