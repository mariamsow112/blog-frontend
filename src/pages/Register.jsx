import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api.js';

export default function Register() {
  const [form, setForm] = useState({ fullName: '', username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api('/register', 'POST', form);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto" style={{ maxWidth: 400 }}>
      <h2 className="mb-3">Créer un compte</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <input className="form-control mb-2" name="fullName" placeholder="Nom complet" onChange={change} required />
      <input className="form-control mb-2" name="username" placeholder="Nom d'utilisateur" onChange={change} required />
      <input className="form-control mb-3" type="password" name="password" placeholder="Mot de passe" onChange={change} required />
      <button className="btn btn-dark w-100">S'inscrire</button>
      <p className="mt-3">Déjà un compte ? <Link to="/login">Se connecter</Link></p>
    </form>
  );
}
