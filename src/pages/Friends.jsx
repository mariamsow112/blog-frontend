import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Friends() {
  const [friends, setFriends] = useState([]);
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);

  const loadFriends = () => api('/friends').then(setFriends);
  useEffect(() => { loadFriends(); }, []);

  const doSearch = async (e) => {
    e.preventDefault();
    setResults(await api(`/users?search=${encodeURIComponent(search)}`));
  };

  const add = async (id) => {
    await api('/friends', 'POST', { friendId: id });
    setResults(results.map((u) => (u.id === id ? { ...u, added: 1 } : u)));
    loadFriends();
  };

  return (
    <>
      <h2 className="mb-3">Rechercher un utilisateur</h2>
      <form onSubmit={doSearch} className="d-flex gap-2 mb-3">
        <input className="form-control" placeholder="Nom d'utilisateur" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <button className="btn btn-dark">Rechercher</button>
      </form>
      <ul className="list-group mb-5">
        {results.map((u) => (
          <li key={u.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span>{u.full_name} (@{u.username})</span>
            {u.added ? (
              <span className="text-success">Ajouté</span>
            ) : (
              <button className="btn btn-sm btn-outline-dark" onClick={() => add(u.id)}>Ajouter</button>
            )}
          </li>
        ))}
      </ul>

      <h2 className="mb-3">Mes amis</h2>
      {friends.length === 0 && <p className="text-muted">Vous n'avez pas encore d'amis.</p>}
      <ul className="list-group">
        {friends.map((f) => (
          <li key={f.id} className="list-group-item">{f.full_name} (@{f.username})</li>
        ))}
      </ul>
    </>
  );
}
