import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

export default function Comments({ postId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  const load = () => api(`/posts/${postId}/comments`).then(setComments);
  useEffect(() => { load(); }, [postId]);

  const add = async (e) => {
    e.preventDefault();
    await api(`/posts/${postId}/comments`, 'POST', { content: text });
    setText('');
    load();
  };

  const remove = async (id) => {
    await api(`/comments/${id}`, 'DELETE');
    load();
  };

  return (
    <div className="mt-3 border-top pt-3">
      {comments.length === 0 && <p className="text-muted small">Aucun commentaire.</p>}
      {comments.map((c) => (
        <div key={c.id} className="d-flex justify-content-between mb-2">
          <span><strong>@{c.username}</strong> {c.content}</span>
          {c.user_id === user.id && (
            <button className="btn btn-sm btn-outline-danger" onClick={() => remove(c.id)}>×</button>
          )}
        </div>
      ))}
      <form onSubmit={add} className="d-flex gap-2">
        <input className="form-control form-control-sm" placeholder="Écrire un commentaire"
          value={text} onChange={(e) => setText(e.target.value)} required />
        <button className="btn btn-sm btn-dark">Envoyer</button>
      </form>
    </div>
  );
}
