import React from 'react';
import { MdSearch } from 'react-icons/md';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="fixed top-[52px] z-[1] flex-h-[52px] w-full items-center justify-center gap-2 border-b border-line bg-surface p-2.5">
      <MdSearch size={30} aria-hidden="true" />
      <input
        type="search"
        aria-label="Buscar campeão"
        placeholder="Buscar campeão pelo nome..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full max-w-[300px] border border-line bg-white px-5 py-[5px] text-[13px] text-black"
      />
    </div>
  );
}
