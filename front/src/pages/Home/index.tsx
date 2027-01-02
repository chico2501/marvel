import React, { useEffect, useState } from 'react';

import ChampionCard from '../../components/ChampionCard';
import { SearchBar } from '../../components/SearchBar';
import api from '../../services/api';
import { Champion } from '../../types/champions';
import getErrorMessage from '../../utils/getErrorMessage';
import normalizeText from '../../utils/normalizeText';

export default function Home() {
  const [champions, setChampions] = useState<Champion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;

    async function loadChampion() {
      try {
        const { data } = await api.get('/champions');
        if (active) {
          setChampions(data.champions);
        }
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadChampion();

    return () => {
      active = false;
    };
  }, []);

  const term = normalizeText(search);
  const results = champions.filter((champion) =>
    normalizeText(champion.name).includes(term)
  );

  const status = loading ? 'Carregando...' : 'Nenhum campeão encontrado';

  return (
    <>
      <SearchBar value={search} onChange={setSearch} />

      <main className="mx-auto w-full max-w-[1190px] px-5 pb-10 pt-[124px]">
        {error && (
          <p role="alert" className="text-center">
            {error}
          </p>
        )}

        {!error && results.length === 0 && (
          <p role="status" className="text-center">
            {status}
          </p>
        )}

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {results.map((champion) => (
            <ChampionCard key={champion.riotId} champion={champion} />
          ))}
        </ul>
      </main>
    </>
  );
}
