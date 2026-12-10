# Todo — список задач

Простое приложение для управления задачами на React, TypeScript и Supabase.

## Возможности

- Добавление новых задач.
- Отметка выполненных задач.
- Удаление задач.
- Сохранение задач в Supabase.
- Загрузка задач после обновления страницы.

## Технологии

- React
- TypeScript
- Vite
- Supabase
- CSS

## Запуск проекта

1. Склонировать репозиторий:

```bash
git clone https://github.com/DoJiLoJi/todo-supabase.git
```

2. Перейти в папку проекта:

```bash
cd todo-supabase
```

3. Установить зависимости:

```bash
npm install
```

4. Создать файл `.env` в корне проекта и заполнить:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

5. Запустить приложение:

```bash
npm run dev
```

## Supabase

Для работы приложения необходимо создать проект Supabase и таблицу `todos`.

SQL для создания таблицы находится в техническом задании проекта.

## Сборка

```bash
npm run build
```
