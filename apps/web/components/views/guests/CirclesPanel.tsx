"use client";

import { useState } from "react";
import { App, Button, Input, Popconfirm } from "antd";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import type { CircleDTO } from "@/lib/models/repositories/guest-circle.repository";
import { createCircle, deleteCircle, renameCircle } from "@/lib/actions/guests";

export default function CirclesPanel({
  slug,
  circles,
  onChanged,
}: {
  slug: string;
  circles: CircleDTO[];
  onChanged: () => void;
}) {
  const { message } = App.useApp();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const add = async () => {
    if (!newName.trim()) return;
    await createCircle(slug, { name: newName });
    setNewName("");
    onChanged();
  };

  const saveRename = async (circleId: string) => {
    await renameCircle(slug, circleId, { name: editName });
    setEditingId(null);
    onChanged();
  };

  const remove = async (circleId: string) => {
    try {
      await deleteCircle(slug, circleId);
      onChanged();
    } catch {
      message.error("Move its guests to another circle before deleting this one.");
    }
  };

  return (
    <aside className="rounded-2xl border border-border-warm bg-white p-5 w-full lg:w-72">
      <h2 className="font-serif text-xl font-bold text-primary mb-1">Circles</h2>
      <p className="text-sm text-charcoal-muted mb-4">
        Group guests to streamline invitations.
      </p>

      <ul className="flex flex-col gap-2 mb-4">
        {circles.map((circle) => (
          <li
            key={circle.id}
            className="flex items-center gap-2 rounded-xl bg-blush-light/60 px-3 py-2"
          >
            {editingId === circle.id ? (
              <>
                <Input
                  size="small"
                  value={editName}
                  aria-label={`Rename ${circle.name}`}
                  onChange={(e) => setEditName(e.target.value)}
                  onPressEnter={() => saveRename(circle.id)}
                />
                <Button
                  size="small"
                  type="text"
                  aria-label="Save circle name"
                  icon={<Check size={14} />}
                  onClick={() => saveRename(circle.id)}
                />
                <Button
                  size="small"
                  type="text"
                  aria-label="Cancel rename"
                  icon={<X size={14} />}
                  onClick={() => setEditingId(null)}
                />
              </>
            ) : (
              <>
                <span className="flex-1 font-medium text-sm">{circle.name}</span>
                <span className="text-xs text-charcoal-muted">
                  {circle.guestCount} {circle.guestCount === 1 ? "guest" : "guests"}
                </span>
                <Button
                  size="small"
                  type="text"
                  aria-label={`Rename ${circle.name}`}
                  icon={<Pencil size={13} />}
                  onClick={() => {
                    setEditingId(circle.id);
                    setEditName(circle.name);
                  }}
                />
                <Popconfirm
                  title={`Delete "${circle.name}"?`}
                  onConfirm={() => remove(circle.id)}
                  okText="Delete"
                >
                  <Button
                    size="small"
                    type="text"
                    danger
                    aria-label={`Delete ${circle.name}`}
                    icon={<Trash2 size={13} />}
                  />
                </Popconfirm>
              </>
            )}
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <Input
          placeholder="New circle name"
          aria-label="New circle name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onPressEnter={add}
        />
        <Button icon={<Plus size={14} />} onClick={add} aria-label="Create circle" />
      </div>
    </aside>
  );
}
