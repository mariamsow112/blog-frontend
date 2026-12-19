import { useState } from 'react';
import { useAuth } from '../AuthContext.jsx';
import Comments from './Comments.jsx';

export default function PostCard({ post, onEdit, onDelete }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const mine = post.user_id === user.id;

  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <h5 className="card-title">{post.title}</h5>
          <span className={`badge ${post.is_public ? 'bg-success' : 'bg-secondary'} align-self-start`}>
            {post.is_public ? 'Public' : 'Privé'}
          </span>
        </div>
        <h6 className="card-subtitle mb-2 text-muted">
          {mine ? 'Moi' : `${post.full_name} (@${post.username})`} –{' '}
          {new Date(post.created_at).toLocaleDateString('fr-FR')}
        </h6>
        <p className="card-text" style={{ whiteSpace: 'pre-wrap' }}>{post.content}</p>

        {mine && (
          <>
            <button className="btn btn-sm btn-outline-dark me-2" onClick={() => onEdit(post)}>Modifier</button>
            <button className="btn btn-sm btn-outline-danger me-2" onClick={() => onDelete(post.id)}>Supprimer</button>
          </>
        )}
        <button className="btn btn-sm btn-link" onClick={() => setShowComments(!showComments)}>
          {showComments ? 'Masquer les commentaires' : 'Commentaires'}
        </button>
        {showComments && <Comments postId={post.id} />}
      </div>
    </div>
  );
}
