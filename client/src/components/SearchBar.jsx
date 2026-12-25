import { Search, X } from 'lucide-react';
import { IoSearch } from "react-icons/io5";

import '../styles/SearchBar.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className='search-bar'>
      <h1 style={{ margin: '16px 0' }}>Search: </h1>
      <div className="search-bar-container">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write product to search..."
          className="search-input"
        />
        <button className="btn btn-search">
          <IoSearch color={"brown"} size={25} style={{ width: '30px' }} />
        </button>
      </div>
    </div>
  );
}