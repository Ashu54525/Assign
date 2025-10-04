import React, { useEffect, useState } from 'react';
import api from '../services/api';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  async function fetchTasks() {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data || []);
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem('token');
        nav('/login');
      } else {
        setMsg({ type: 'error', text: 'Failed to load tasks' });
      }
    }
  }

  useEffect(()=>{ fetchTasks(); }, []);

  async function handleCreate(data) {
    try {
      const res = await api.post('/tasks', data);
      // prepend new task
      setTasks(prev=>[res.data, ...prev]);
      setMsg({ type: 'success', text: 'Task created' });
    } catch (err) {
      setMsg({ type: 'error', text: err?.response?.data?.message || 'Failed to create' });
    }
  }

  async function handleUpdate(id, updates) {
    try {
      const res = await api.put(`/tasks/${id}`, updates);
      setTasks(prev => prev.map(t => String(t.id || t._id) === String(id) ? res.data : t));
      setMsg({ type: 'success', text: 'Task updated' });
    } catch (err) {
      setMsg({ type: 'error', text: err?.response?.data?.message || 'Failed to update' });
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => String(t.id || t._id) !== String(id)));
      setMsg({ type: 'success', text: 'Deleted' });
    } catch (err) {
      setMsg({ type: 'error', text: err?.response?.data?.message || 'Failed to delete' });
    }
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    nav('/login');
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Dashboard</h3>
        <div>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {msg && <div className={`alert ${msg.type}`}>{msg.text}</div>}

      <TaskForm onCreate={handleCreate} />

      <h4>Your tasks</h4>
      {!tasks.length ? <p>No tasks yet</p> : (
        <div className="task-list">
          {tasks.map(t => (
            <TaskItem key={t.id || t._id} task={t} onUpdate={handleUpdate} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
