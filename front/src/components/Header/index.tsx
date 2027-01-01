import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import Avatar from '../Avatar';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/images/logo.png';

export default function Header() {
  const { user, logout } = useAuth();
  const [leaving, setLeaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const displayName = user ? user?.name || user?.email : '';

  const handleLogout = async () => {
    setFailed(false);
    setLeaving(true);
    try {
      await logout();
    } catch (err) {
      setFailed(true);
    } finally {
      setLeaving(false);
    }
  };

  return (
    <header className="fixed z-[1] flex h-[52px] w-full justify-center border-b border-line bg-surface px-[30px]">
      <Link to="/">
        <img src={logo} alt="Projeto LOL" className="h-full" />
      </Link>

      {user && (
        <div className="absolute right-4 flex h-full items-center gap-4 text-sm">
          <Link
            to="/profile"
            aria-label={`Perfil de ${displayName}`}
            className="flex items-center gap-2 hover:text-brand"
          >
            <Avatar name={displayName} url={user.avatarUrl} />
            <span className="hidden max-w-[160px] truncate md:block">
              {displayName}
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={leaving}
            className="font-bold hover:text-brand disabled:opacity-60"
          >
            Sair
          </button>
        </div>
      )}

      {failed && (
        <p
          role="alert"
          className="absolute right-4 top-[50px] border border-brand bg-surface p-3 text-sm "
        >
          Não foi possível sair. Tente novamente.
        </p>
      )}
    </header>
  );
}
