import React, { useEffect, useState, useMemo } from 'react'

import { useDebounce } from '../hooks/useDebounce';

import SearchBar from './SearchBar'
import CategoryFilter from './CategoryFilter'

import { IoIosClose } from "react-icons/io";

const ProductsMenu = ({ filtered, search, setSearch, category, setCategory }) => {
    const debouncedSearch = useDebounce(search, 250);
    const [loading, setLoading] = useState(true);
          {/* Results count */}
    <p className="mb-6 text-sm text-gray-500">
    {loading
        ? 'Loading products...'
        : `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`}
    </p>

    return (
        <div className='products-menu'>
            <div className=''>
                <div className="products-header">
                    <SearchBar value={search} onChange={setSearch} />
                </div>

                <div className="products-category">
                    <CategoryFilter selected={category} onSelect={setCategory} />
                </div>
            </div>
        </div>
    )
}

export default ProductsMenu