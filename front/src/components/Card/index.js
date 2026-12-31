/* eslint-disable react/prop-types */
import React from 'react';
import { MdFavorite } from 'react-icons/md';

const Card = ({ comic, handleComic, openModal, selectedComics }) => {
  const statusCard = selectedComics.find((c) => c.id === comic.id);

  return (
    <li
      className={`flex w-full flex-col justify-between border bg-black p-5 transition-colors duration-200 ease-in min-[861px]:w-1/3 min-[1231px]:w-1/4 ${
        statusCard ? 'border-brand' : 'border-white/5 hover:border-white/20'
      }`}
    >
      <div className="flex flex-col items-center">
        <img
          src={`${comic.thumbnail.path}.${comic.thumbnail.extension}`}
          alt={comic.title}
          className="max-h-[200px] cursor-pointer border border-[#666] transition-colors duration-200 ease-in hover:border-white"
          onClick={() => openModal(comic.id)}
          aria-hidden="true"
        />
        <h3 className="my-5 text-center text-lg font-bold uppercase">
          {comic.title}
        </h3>
      </div>

      <button
        className={`flex items-center justify-center gap-[5px] text-sm font-bold transition-colors duration-200 ease-in ${
          statusCard ? 'text-brand' : 'text-[#333] hover:text-white'
        }`}
        type="button"
        onClick={() => handleComic(comic.id)}
      >
        <MdFavorite size={30} /> Selecione
      </button>
    </li>
  );
};

export default Card;
