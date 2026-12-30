import React from 'react';
import PropTypes from 'prop-types';
import { MdSearch } from 'react-icons/md';

const SearchBar = ({ searchStatus, searchTerm, searchComic }) => (
  <>
    <div className="fixed top-[52px] z-[1] flex h-[52px] w-full justify-center border-b border-line bg-surface p-2.5">
      <MdSearch size={30} />
      <input
        className="w-[300px] border border-line bg-white px-5 py-[5px] text-[13px] uppercase text-black"
        type="text"
        placeholder="Pesquise por título..."
        name="search"
        value={searchTerm}
        onChange={searchComic}
      />
    </div>
    {searchStatus && (
      <div className="p-[30px] text-[13px]">Nenhum comic encontrado.</div>
    )}
  </>
);

SearchBar.propTypes = {
  searchStatus: PropTypes.bool.isRequired,
  searchTerm: PropTypes.string.isRequired,
  searchComic: PropTypes.func.isRequired,
};

export default SearchBar;
