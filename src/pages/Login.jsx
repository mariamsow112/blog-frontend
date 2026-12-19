import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api('/login', 'POST', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto" style={{ maxWidth: 400 }}>
      <h2 className="mb-3">Connexion</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <input className="form-control mb-2" name="username" placeholder="Nom d'utilisateur" onChange={change} required />
      <input className="form-control mb-3" type="password" name="password" placeholder="Mot de passe" onChange={change} required />
      <button className="btn btn-dark w-100">Se connecter</button>
      <p className="mt-3">Pas de compte ? <Link to="/register">S'inscrire</Link></p>
    </form>
  );
}
