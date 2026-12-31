import React, { ComponentType } from 'react';
import { Redirect, Route } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

interface PrivateRouteProps {
  path: string;
  component: ComponentType;
  exact?: boolean;
}

export default function PrivateRoute({
  path,
  component,
  exact,
}: PrivateRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <p className="pt-[104px] text-center" role="status">
        Carregando...
      </p>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  return <Route path={path} exact={exact} component={component} />;
}
