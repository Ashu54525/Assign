import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await api.post('/auth/register', form);
      setMsg({ type: 'success', text: 'Registered successfully. Redirecting to login...' });
      setTimeout(() => nav('/login'), 800);
    } catch (err) {
      const text = err?.response?.data?.message || JSON.stringify(err?.response?.data) || err.message;
      setMsg({ type: 'error', text });
    }
  }

  return (
    <div className="card">
      <h3>Register</h3>
      {msg && <div className={`alert ${msg.type}`}>{msg.text}</div>}
      <form onSubmit={handleSubmit}>
        <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="Name (optional)" />
        <input value={form.email} onChange={e=>setForm({...form, email: e.target.value})} placeholder="Email" required />
        <input value={form.password} onChange={e=>setForm({...form, password: e.target.value})} placeholder="Password" type="password" required />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
