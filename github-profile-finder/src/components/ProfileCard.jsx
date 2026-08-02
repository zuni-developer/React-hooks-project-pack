export default function ProfileCard({ user }) {
  if (!user) return null;

  return (
    <div className="profile-card">
      <img src={user.avatar_url} alt={user.login} className="avatar" />
      <div className="profile-info">
        <h2>{user.name || user.login}</h2>
        <p className="username">@{user.login}</p>
        {user.bio && <p className="bio">{user.bio}</p>}

        <div className="stats">
          <div>
            <strong>{user.public_repos}</strong>
            <span>Repos</span>
          </div>
          <div>
            <strong>{user.followers}</strong>
            <span>Followers</span>
          </div>
          <div>
            <strong>{user.following}</strong>
            <span>Following</span>
          </div>
        </div>
        <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
          View on GitHub
        </a>
      </div>
    </div>
  );
}