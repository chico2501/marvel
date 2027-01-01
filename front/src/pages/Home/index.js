import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import SearchBar from '../../components/SearchBar';
import ComicList from '../../components/ComicList';

const Home = () => {
  const apikey = 'f38708c6ffe5dbdf2efe0c2c9aeda48b';
  const hash = '0fe0e7f2f3382375948fed5c2d448f87';

  const [comics, setComics] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchStatus, setSearchStatus] = useState(false);
  const [selectedComics, setSelectedComics] = useState([]);

  const getComics = () => {
    api
      .get('comics', {
        params: {
          ts: '1',
          apikey,
          hash,
        },
      })
      .then((response) => {
        if (response.status === 204 || response.status === 404) {
          return false;
        }
        return response.data;
      })
      .then((response) => {
        const data = response.data.results.map((comic) => ({
          ...comic,
        }));
        setComics(data);
      });
  };

  const selectComic = (id) => {
    api
      .get(`comics/${id}`, {
        params: {
          ts: '1',
          apikey,
          hash,
        },
      })
      .then((response) => {
        if (response.status === 204 || response.status === 404) {
          return false;
        }
        return response.data;
      })
      .then((response) => {
        setSelectedComics([...selectedComics, response.data.results[0]]);
      });
  };

  useEffect(() => {
    getComics();
  }, [selectedComics]);

  useEffect(() => {
    const results = comics.filter(
      (commic) =>
        commic.id === searchTerm ||
        commic.title.toLowerCase().includes(searchTerm)
    );

    if (results.length > 0) {
      setSearchStatus(false);
    } else {
      setSearchStatus(true);
    }
    setSearchResults(results);
  }, [comics, searchTerm]);

  const handleComic = (id) => {
    let newSelected = null;
    const selected = selectedComics.find((c) => c.id === id);

    if (selected) {
      newSelected = selectedComics.filter((c) => c.id !== id);
      setSelectedComics(newSelected);
    } else selectComic(id);
  };

  const searchComic = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="flex flex-col items-center pt-[104px]">
      <SearchBar
        searchStatus={searchStatus}
        searchTerm={searchTerm}
        searchComic={searchComic}
      />

      <ComicList
        searchResults={searchResults}
        selectedComics={selectedComics}
        handleComic={handleComic}
      />
    </div>
  );
};

export default Home;
