import { useState } from 'react';

export default function PostForm({ post, onSave, onCancel }) {
  const [title, setTitle] = useState(post?.title || '');
  const [content, setContent] = useState(post?.content || '');
  const [isPublic, setIsPublic] = useState(post ? !!post.is_public : false);

  const submit = async (e) => {
    e.preventDefault();
    await onSave({ title, content, isPublic });
    if (!post) { setTitle(''); setContent(''); setIsPublic(false); }
  };

  return (
    <form onSubmit={submit} className="card card-body">
      <input className="form-control mb-2" placeholder="Titre" value={title}
        onChange={(e) => setTitle(e.target.value)} required />
      <textarea className="form-control mb-2" rows="4" placeholder="Contenu" value={content}
        onChange={(e) => setContent(e.target.value)} required />
      <div className="form-check mb-3">
        <input className="form-check-input" type="checkbox" id="public" checked={isPublic}
          onChange={(e) => setIsPublic(e.target.checked)} />
        <label className="form-check-label" htmlFor="public">Article public (visible par mes amis)</label>
      </div>
      <div>
        <button className="btn btn-dark me-2">{post ? 'Enregistrer' : 'Publier'}</button>
        {post && <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Annuler</button>}
      </div>
    </form>
  );
}
