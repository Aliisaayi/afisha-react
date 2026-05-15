import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '' });
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Заполните имя и почту');
      return;
    }
    login(form.name, form.email);
    navigate('/');
  }

  return (
    <section className="login-page">
      <form onSubmit={handleSubmit} className="login-form">
        <h1>Вход</h1>
        <p>Войдите, чтобы приложение запомнило ваш профиль и показывало его в шапке.</p>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Имя"
        />
        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Почта"
          type="email"
        />
        {error && <span className="error">{error}</span>}
        <button className="main-btn">Войти</button>
      </form>
    </section>
  );
}
