import './SearchBar.css';
import { assets } from '../assets/assets';
import { useContext, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';

function SearchBox({ inputText, onInput }) {
  const { showSearch, setShowSearch, toggleSearch } = useContext(ShopContext);
  return (
    <>
      {showSearch == false ? (
        ''
      ) : (
        <div className="searchbar-container flex">
          <input
            type="text"
            placeholder="Seacrh..."
            onInput={onInput}
            className="searchbar-input"
            value={inputText}
          />
          <img
            onClick={toggleSearch}
            className="close-btn btn-icon"
            src={assets.cross_icon}
            alt=""
          />
        </div>
      )}
    </>
  );
}

export default SearchBox;
