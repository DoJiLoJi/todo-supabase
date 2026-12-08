import { supabase } from './lib/supabase';
import type { Todo } from './types';

// Получение всех задач
export async function fetchTodos(): Promise<Todo[]> {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })
    .overrideTypes<Todo[], { merge: false }>();

  if (error) {
    throw error;
  }

  return data;
}

// Добавление задачи
export async function addTodo(title: string): Promise<void> {
  const { error } = await supabase
    .from('todos')
    .insert({ title });

  if (error) {
    throw error;
  }
}

// Изменение статуса задачи
export async function updateTodo(
  id: string,
  isDone: boolean
): Promise<void> {
  const { error } = await supabase
    .from('todos')
    .update({ is_done: isDone })
    .eq('id', id);

  if (error) {
    throw error;
  }
}

// Удаление задачи
export async function deleteTodo(id: string): Promise<void> {
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id);

  if (error) {
    throw error;
  }
}