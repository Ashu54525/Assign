import React, { useState } from 'react';

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ title: task.title || '', description: task.description || '', status: task.status || 'todo' });

  async function save() {
    await onUpdate(task.id || task._id, form);
    setEditing(false);
  }

  return (
    <div className="task-item">
      {editing ? (
        <>
          <div style={{ flex: 1 }}>
            <input value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
            <input value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
            <select value={form.status} onChange={e=>setForm({...form, status: e.target.value})}>
              <option value="todo">todo</option>
              <option value="in-progress">in-progress</option>
              <option value="done">done</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={save}>Save</button>
            <button onClick={()=>setEditing(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <div className="meta">
            <strong>{task.title}</strong>
            <p style={{ margin: 6 }}>{task.description}</p>
            <small>Status: {task.status}</small>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={()=>setEditing(true)}>Edit</button>
            <button onClick={()=>onDelete(task.id || task._id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}
