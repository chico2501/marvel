import React, { FormEvent, useState } from 'react';
import { Link, Redirect, useLocation } from 'react-router-dom';

import AuthLayout from '../../components/AuthLayout';
import TextField from '../../components/TextField';
import { useAuth } from '../../context/AuthContext';
import getErrorMessage from '../../utils/getErrorMessage';

function getSsoError(search: string) {
  switch (new URLSearchParams(search).get('error')) {
    case 'google':
      return 'Não foi possível entrar com o Google. Tente novamente.';
    case 'microsoft':
      return 'Não foi possível entrar com a Microsoft. Tente novamente.';
    case 'sessao':
      return 'Não foi possível concluir o login. Tente novamente.';
    default:
      return '';
  }
}

export default function Login() {
  const { user, loading, login } = useAuth();
  const { search } = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(() => getSsoError(search));
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
    } catch (err) {
      setError(getErrorMessage(err));
      setSubmitting(false);
    }
  }

  if (user) {
    return <Redirect to="/" />;
  }

  return (
    <AuthLayout
      title="Entrar"
      error={error}
      buttonText={submitting ? 'Entrando...' : 'Entrar'}
      disabled={submitting || loading}
      onSubmit={handleSubmit}
      footer={
        <>
          Não tem conta?{' '}
          <Link to="/register" className="text-brand underline">
            Cadastre-se
          </Link>
        </>
      }
    >
      <TextField
        id="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        value={email}
        onChange={setEmail}
      />
      <TextField
        id="password"
        label="Senha"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={setPassword}
        minLength={8}
      />
    </AuthLayout>
  );
}
