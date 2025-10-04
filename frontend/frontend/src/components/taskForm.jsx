import React, { useState } from 'react';

export default function TaskForm({ onCreate }) {
  const [form, setForm] = useState({ title: '', description: '' });

  function submit(e) {
    e.preventDefault();
    if (!form.title) return;
    onCreate(form);
    setForm({ title: '', description: '' });
  }

  return (
    <form onSubmit={submit} className="task-form">
      <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
      <input placeholder="Description" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
      <button type="submit">Create</button>
    </form>
  );
}
