import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await api.post('/auth/login', form);
      const token = res.data.token;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(res.data.user || {}));
      setMsg({ type: 'success', text: 'Logged in' });
      nav('/dashboard');
    } catch (err) {
      const text = err?.response?.data?.message || JSON.stringify(err?.response?.data) || err.message;
      setMsg({ type: 'error', text });
    }
  }

  return (
    <div className="card">
      <h3>Login</h3>
      {msg && <div className={`alert ${msg.type}`}>{msg.text}</div>}
      <form onSubmit={handleSubmit}>
        <input value={form.email} onChange={e=>setForm({...form, email: e.target.value})} placeholder="Email" required />
        <input value={form.password} onChange={e=>setForm({...form, password: e.target.value})} placeholder="Password" type="password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
