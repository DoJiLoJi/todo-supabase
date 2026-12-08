import { useState } from 'react';
import type { FormEvent } from 'react';

interface AddTodoProps {
  onAdd: (title: string) => Promise<boolean>;
}

export function AddTodo({ onAdd }: AddTodoProps) {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const success = await onAdd(trimmedTitle);

      if (success) {
        setTitle('');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Введите новую задачу..."
        aria-label="Название новой задачи"
      />

      <button type="submit" disabled={!title.trim() || isSubmitting}>
        {isSubmitting ? 'Добавление...' : 'Добавить'}
      </button>
    </form>
  );
}