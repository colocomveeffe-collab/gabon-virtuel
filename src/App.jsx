import { useState } from 'react';
import './App.css';

const publications = [
  {
    id: 1,
    author: 'Gabon Actualités',
    category: 'Actualités',
    time: 'Il y a 15 min',
    text: 'Bienvenue sur Gabon Virtuel ! Le nouvel espace numérique qui rassemble les Gabonais, les entreprises et les talents.',
    likes: 128,
    comments: 24,
    symbol: '🇬🇦',
  },
  {
    id: 2,
    author: 'Entrepreneurs du Gabon',
    category: 'Entrepreneuriat',
    time: 'Il y a 32 min',
    text: 'Vous avez une idée de projet ou une entreprise ? Gabon Virtuel est aussi un espace pour faire connaître vos activités.',
    likes: 86,
    comments: 12,
    symbol: '💼',
  },
];

function App() {
  const [likes, setLikes] = useState([]);
  const [postText, setPostText] = useState('');
  const [posts, setPosts] = useState(publications);

  const toggleLike = (id) => {
    setLikes((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };
const handlePublish = () => {
    if (!postText.trim()) return;

    const newPost = {
      id: Date.now(),
      author: 'Vous',
      category: 'Communauté',
      time: "À l'instant",
      text: postText,
      likes: 0,
      comments: 0,
      symbol: '👤',
    };

    setPosts((current) => [newPost, ...current]);
    setPostText('');
  };
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">G</span>
          <span>Gabon<span className="brand-light">Virtuel</span></span>
        </div>

        <input
          className="search"
          type="search"
          placeholder="Rechercher sur Gabon Virtuel..."
        />

        <div className="top-actions">
          <button>Accueil</button>
          <button>Messages</button>
          <button className="profile">M</button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <p className="side-title">MENU PRINCIPAL</p>
          <a className="active">⌂ Accueil</a>
          <a>▣ Vidéos</a>
          <a>♧ Communautés</a>
          <a>♧ Entreprises</a>
          <a>▤ Marketplace</a>
          <a>➤ Livraison</a>
          <a>✉ Messages</a>
          <a>⚙ Paramètres</a>

          <div className="sidebar-footer">
            <span>🇬🇦</span>
            <strong>Un Gabon connecté.</strong>
            <p>Un espace pour tous.</p>
          </div>
        </aside>

        <main className="feed">
          <div className="welcome">
            <span className="welcome-tag">BIENVENUE SUR</span>
            <h1>Gabon Virtuel</h1>
            <p>Le Gabon se connecte, partage et entreprend.</p>
          </div>

          <section className="stories">
            <h2>Découvrir</h2>
            <div className="story-list">
              <div className="story add-story">
                <span>＋</span>
                <small>Votre story</small>
              </div>
              <div className="story"><span>🇬🇦</span><small>Actualités</small></div>
              <div className="story"><span>🎓</span><small>Étudiants</small></div>
              <div className="story"><span>💼</span><small>Business</small></div>
              <div className="story"><span>🎬</span><small>Créateurs</small></div>
            </div>
          </section>

          <section className="composer">
            <h2>Créer une publication</h2>
            <textarea
              value={postText}
              onChange={(event) => setPostText(event.target.value)}
              placeholder="Quoi de neuf au Gabon ?"
            />
            <div className="composer-bottom">
              <span>📷 Photo · 🎬 Vidéo</span>
              <button
                className="publish"
                onClick={handlePublish}
                disabled={!postText.trim()}
              >
                Publier
              </button>
            </div>
          </section>

          <section className="publications">
            <h2>Fil d'actualité</h2>

            {posts.map((post) => (
              <article className="post" key={post.id}>
                <div className="post-header">
                  <div className="avatar">{post.symbol}</div>
                  <div>
                    <strong>{post.author}</strong>
                    <p>{post.category} · {post.time}</p>
                  </div>
                </div>

                <p className="post-text">{post.text}</p>

                <div className="post-stats">
                  {post.likes + (likes.includes(post.id) ? 1 : 0)} mentions J'aime
                  <span>{post.comments} commentaires</span>
                </div>

                <div className="post-actions">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={likes.includes(post.id) ? 'liked' : ''}
                  >
                    ♡ J'aime
                  </button>
                  <button>▢ Commenter</button>
                  <button>➦ Partager</button>
                </div>
              </article>
            ))}
          </section>
        </main>

        <aside className="rightbar">
          <section className="info-card">
            <h3>À découvrir</h3>
            <p>🇬🇦 Les actualités du Gabon</p>
            <p>💡 Les initiatives locales</p>
            <p>🏢 Les entreprises gabonaises</p>
          </section>

          <section className="info-card">
            <h3>Notre ambition</h3>
            <p>Connecter les personnes, les entreprises et les services du Gabon sur une seule plateforme.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default App;