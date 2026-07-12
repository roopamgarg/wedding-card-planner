"use client";

import { useState } from "react";
import { Button, Checkbox, Input, Select } from "antd";
import { Trash2 } from "lucide-react";
import type { TodoDTO } from "@/lib/models/repositories/todo.repository";
import { createTodo, deleteTodo, toggleTodo } from "@/lib/actions/todos";

const PRIORITY_LABEL: Record<number, string> = { 1: "High", 2: "Medium", 3: "Low" };

export default function TodoList({
  slug,
  initialTodos,
}: {
  slug: string;
  initialTodos: TodoDTO[];
}) {
  const [todos, setTodos] = useState(initialTodos);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState(2);

  const resort = (list: TodoDTO[]) =>
    [...list].sort(
      (a, b) =>
        Number(a.done) - Number(b.done) ||
        a.priority - b.priority ||
        (a.dueDate ? new Date(a.dueDate).getTime() : Infinity) -
          (b.dueDate ? new Date(b.dueDate).getTime() : Infinity)
    );

  const add = async () => {
    if (!title.trim()) return;
    const todo = await createTodo(slug, { title, priority });
    setTodos((prev) => resort([...prev, todo]));
    setTitle("");
  };

  const toggle = async (todo: TodoDTO) => {
    const updated = await toggleTodo(slug, todo.id);
    setTodos((prev) => resort(prev.map((t) => (t.id === todo.id ? updated : t))));
  };

  const remove = async (todo: TodoDTO) => {
    await deleteTodo(slug, todo.id);
    setTodos((prev) => prev.filter((t) => t.id !== todo.id));
  };

  return (
    <div className="rounded-2xl border border-border-warm bg-white p-5" data-testid="todo-list">
      <h2 className="font-serif text-xl font-bold text-primary mb-4">Priority todos</h2>

      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Add a task — e.g. finalize seating"
          aria-label="New todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onPressEnter={add}
        />
        <Select
          value={priority}
          aria-label="Priority"
          onChange={setPriority}
          style={{ width: 110 }}
          options={[1, 2, 3].map((p) => ({ value: p, label: PRIORITY_LABEL[p] }))}
        />
        <Button type="primary" onClick={add} disabled={!title.trim()}>
          Add
        </Button>
      </div>

      <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-3">
            <Checkbox
              checked={todo.done}
              onChange={() => toggle(todo)}
              aria-label={`Mark ${todo.title} ${todo.done ? "open" : "done"}`}
            />
            <span
              className={`flex-1 ${todo.done ? "line-through text-charcoal-muted" : ""}`}
            >
              {todo.title}
            </span>
            <span className="text-xs text-charcoal-muted">
              {PRIORITY_LABEL[todo.priority]}
            </span>
            <Button
              type="text"
              size="small"
              danger
              aria-label={`Delete ${todo.title}`}
              icon={<Trash2 size={14} />}
              onClick={() => remove(todo)}
            />
          </li>
        ))}
        {todos.length === 0 && (
          <li className="text-charcoal-muted text-sm">Nothing on the list yet.</li>
        )}
      </ul>
    </div>
  );
}
