import React, { FormEvent, useState, useEffect } from 'react';
import Avatar from '../../components/Avatar';
import { User } from '../../context/AuthContext';
import api from '../../services/api';
import getErrorMessage from '../../utils/getErrorMessage';
import TextField from '../../components/TextField';

interface ProfileData extends User {
  hasPassword: boolean;
  providers: string[];
}

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loadError, setLoadError] = useState('');

  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const { data } = await api.get('/auth/me');
        if (active) {
          setProfile(data.user);
        }
      } catch (err) {
        if (active) {
          setLoadError(getErrorMessage(err));
        }
      }
    }
    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');

    if (password !== confirmation) {
      setError('As senhas não são iguais');
      return;
    }

    setSubmitting(true);

    try {
      await api.post('auth/password', { password });
      setProfile((current) => current && { ...current, hasPassword: true });
      setSuccess(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  if (!profile) {
    return (
      <p
        className="pt-[140px] text-center"
        role={loadError ? 'alert' : 'status'}
      >
        {loadError || 'Carregando...'}
      </p>
    );
  }

  const loginMethods = [
    { label: 'E-mail e senha', active: profile.hasPassword },
    { label: 'Google', active: profile.providers.includes('google') },
    { label: 'Microsoft', active: profile.providers.includes('microsoft') },
  ];

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-col gap-8 px-5 pb-10 pt-[92px]">
      <h1 className="text-center text-3xl font-bold">Meu perfil</h1>

      <section className="flex items-center gap-4">
        <Avatar name={profile.name || profile.email} url={profile.avatarUrl} />

        <div className="min-w-0 break-words">
          <p className="font-bold">{profile.name}</p>
          <p className="text-sm text-[#aaa]">{profile.email}</p>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Formas de login</h2>

        <ul className="border border-line">
          {loginMethods.map((method) => (
            <li
              key={method.label}
              className="flex justify-between border-b border-line p-3 last:border-b-0"
            >
              {method.label}
              <span
                className={method.active ? 'text-[#60df54]' : 'text-[#aaa]'}
              >
                {method.active ? 'Ativo' : 'Não ativado'}
              </span>
            </li>
          ))}
        </ul>

        {success && (
          <p role="status" className="border border-[#60df54] p-3 text-center">
            Senha definida. Agora você pode entrar com e-mail e senha.
          </p>
        )}

        {!profile.hasPassword && (
          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold">Definir senha</h2>
            {error && (
              <p
                role="alert"
                className="border border-brand p-3 text-center text-[#ff8080]"
              >
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <TextField
                id="new-password"
                label="Nova senha (mínimo de 8 caracteres)"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={password}
                onChange={setPassword}
              />
              <TextField
                id="confirm-password"
                label="Repita a senha"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={confirmation}
                onChange={setConfirmation}
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-brand-dark p-[15px] font-bold uppercase text-white hover:bg-[#a00] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Salvando...' : 'Definir senha'}
              </button>
            </form>
          </section>
        )}
      </section>
    </main>
  );
}
