import React, { FormEvent, useState } from 'react';
import { Link, Redirect } from 'react-router-dom';

import AuthLayout from '../../components/AuthLayout';
import TextField from '../../components/TextField';
import { useAuth } from '../../context/AuthContext';
import getErrorMessage from '../../utils/getErrorMessage';

export default function Register() {
  const { user, loading, register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await register(name, email, password);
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
      title="Criar conta"
      error={error}
      buttonText={submitting ? 'Criando conta...' : 'Criar conta'}
      disabled={submitting || loading}
      onSubmit={handleSubmit}
      footer={
        <>
          Já tem conta?{' '}
          <Link to="/login" className="text-brand underline">
            Entrar
          </Link>
        </>
      }
    >
      <TextField
        id="name"
        label="Nome"
        type="text"
        autoComplete="name"
        minLength={2}
        maxLength={100}
        value={name}
        onChange={setName}
      />
      <TextField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={setEmail}
      />
      <TextField
        id="password"
        label="Senha (mínimo de 8 caracteres)"
        type="password"
        autoComplete="new-password"
        minLength={8}
        value={password}
        onChange={setPassword}
      />
    </AuthLayout>
  );
}
