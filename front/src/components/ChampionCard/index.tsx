import React from 'react';

import { Champion } from '../../types/champions';

const TAG_LABELS: Record<string, string> = {
  Assassin: 'Assassino',
  Fighter: 'Lutador',
  Mage: 'Mago',
  Marksman: 'Atirador',
  Support: 'Suporte',
  Tank: 'Tanque',
};

interface ChampionsCardProps {
  champion: Champion;
}

export default function ChampionCard({ champion }: ChampionsCardProps) {
  const { name, title, tags, loadingUrl } = champion;
  return (
    <li className="flex flex-col border border-line bg-surface">
      <img
        src={loadingUrl}
        alt=""
        loading="lazy"
        width={308}
        height={560}
        className="h-auto w-full"
      />
      <div className="flex flex-1 flex-col gap-1 p-3 text-center">
        <h2 className="font-bold uppercase">{name}</h2>
        <p className="text-sm text-[#aaa]">{title}</p>
        <p className="mt-auto pt-1 text-xs text-[#aaa]">
          {tags.map((tag) => TAG_LABELS[tag] ?? tag).join(' / ')}
        </p>
      </div>
    </li>
  );
}
