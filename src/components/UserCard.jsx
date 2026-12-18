import { formatDate } from '../utils/format.js';

// Cabecera del perfil: avatar con iniciales + datos del usuario.
function UserCard({ user }) {
  const words = user.name.split(' ');
  let initials = '';
  for (const word of words) {
    initials = initials + word[0];
  }

  return (
    <section className="profile-user">
      <div className="user-card">
        <div className="avatar" aria-hidden="true">{initials}</div>
        <div>
          <h2 className="user-card__name">{user.name}</h2>
          <p className="user-card__since">Cliente desde {formatDate(user.memberSince)}</p>
        </div>
      </div>

      <dl className="user-data">
        <dt>Usuario</dt>
        <dd>{user.username}</dd>
        <dt>Email</dt>
        <dd>{user.email}</dd>
        <dt>Dirección</dt>
        <dd>{user.address}</dd>
      </dl>
    </section>
  );
}

export default UserCard;
