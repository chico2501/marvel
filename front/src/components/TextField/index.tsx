import React from 'react';

interface TextFieldProps {
  id: string;
  label: string;
  type: 'text' | 'email' | 'password';
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  minLength?: number;
  maxLength?: number;
}

export default function TextField({
  label,
  type,
  id,
  value,
  onChange,
  autoComplete,
  minLength,
  maxLength,
}: TextFieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5 text-sm">
      {label}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        minLength={minLength}
        maxLength={maxLength}
        required
        className="border border-[#666] bg-surface p-3 text-base text-white"
      />
    </label>
  );
}
