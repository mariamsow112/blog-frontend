import { useEffect, useState } from 'react';
import { api } from '../api.js';
import PostForm from '../components/PostForm.jsx';
import PostCard from '../components/PostCard.jsx';

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = () =>
    api('/posts').then(setPosts).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const save = async (data) => {
    if (editing) await api(`/posts/${editing.id}`, 'PUT', data);
    else await api('/posts', 'POST', data);
    setEditing(null);
    load();
  };

  const remove = async (id) => {
    if (!confirm('Supprimer cet article ?')) return;
    await api(`/posts/${id}`, 'DELETE');
    load();
  };

  return (
    <>
      <h2 className="mb-3">{editing ? "Modifier l'article" : 'Nouvel article'}</h2>
      <PostForm key={editing?.id || 'new'} post={editing} onSave={save} onCancel={() => setEditing(null)} />

      <h2 className="mt-5 mb-3">Mes articles et ceux de mes amis</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {posts.length === 0 && <p className="text-muted">Aucun article pour le moment.</p>}
      {posts.map((p) => (
        <PostCard key={p.id} post={p} onEdit={setEditing} onDelete={remove} />
      ))}
    </>
  );
}
