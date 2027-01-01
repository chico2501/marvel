import React from 'react';

interface AvatarProps {
  name: string;
  url?: string | null;
}

export default function Avatar({ name, url }: AvatarProps) {
  if (url) {
    return (
      <img
        src={url}
        alt=""
        referrerPolicy="no-referrer"
        className="h-8 w-8 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex w-8 h-8 items-center justify-center rounded-full bg-brand-dark font-bold uppercase"
    >
      {name.charAt(0)}
    </span>
  );
}
