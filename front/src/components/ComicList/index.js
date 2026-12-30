/* eslint-disable react/prop-types */
import React from 'react';
import Card from '../Card';

const ComicList = ({
  searchResults,
  selectedComics,
  handleComic,
  openModal,
}) => (
  <ul className="flex w-full max-w-[1190px] flex-wrap">
    {searchResults.map((comic) => (
      <Card
        key={comic.id}
        comic={comic}
        handleComic={handleComic}
        selectedComics={selectedComics}
        openModal={openModal}
      />
    ))}
  </ul>
);

export default ComicList;
