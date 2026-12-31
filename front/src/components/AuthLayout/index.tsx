import React, { FormEvent, ReactNode } from 'react';
import SocialButtons from '../SocialButtons';

interface AuthLayoutProps {
  title: string;
  error: string;
  buttonText: string;
  disabled: boolean;
  onSubmit: (event: FormEvent) => void;
  children: ReactNode;
  footer: ReactNode;
}

export default function AuthLayout({
  title,
  error,
  buttonText,
  disabled,
  onSubmit,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <main className="mx-auto flex w-full max-w-[380px] flex-col gap-5 px-5 pb-10 pt-[92px]">
      <h1 className="text-center text-3xl font-bold">{title}</h1>
      {error && (
        <p
          role="alert"
          className="border border-brand p-3 text-center text-[#FF8080]"
        >
          {error}
        </p>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        {children}
        <button
          type="submit"
          disabled={disabled}
          className="bg-brand-dark p-[15px] font-bold uppercase text-white hover:bg-[#a00] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {buttonText}
        </button>
      </form>

      <p className="text-center text-[#aaa]">ou</p>

      <SocialButtons />

      <p className="text-center">{footer}</p>
    </main>
  );
}
