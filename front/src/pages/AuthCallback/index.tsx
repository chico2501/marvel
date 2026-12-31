import React from 'react';
import { Redirect } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

export default function AuthCallback() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <p className="pt-[104px] text-center" role="status">
        Entrando...
      </p>
    );
  }

  return <Redirect to={user ? '/' : '/login?erro=sessao'} />;
}
