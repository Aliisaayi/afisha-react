import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError('Заполните имя, почту и пароль');
      return;
    }

    if (form.password.length < 6) {
      setError('Пароль должен быть не короче 6 символов');
      return;
    }

    login(form.name, form.email);
    navigate('/');
  }

  return (
    <section className="login-page">
      <form onSubmit={handleSubmit} className="login-form">
        <h1>Регистрация</h1>
        <p>Создайте профиль, чтобы сохранять избранные мероприятия и быстрее возвращаться к афише.</p>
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
        <input
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Пароль"
          type="password"
        />
        {error && <span className="error">{error}</span>}
        <button className="main-btn">Зарегистрироваться</button>
      </form>
    </section>
  );
}
