import { useDispatch, useSelector } from "react-redux";
import { setSearch, setCategory, setSort } from "../features/products/productsSlice";
import { AiOutlineSearch } from "react-icons/ai";
import { BiFilterAlt } from "react-icons/bi";
import { useDebounce } from "../hooks/useDebounce";

export default function SearchFilterBar({ categories }) {
  const dispatch = useDispatch();
  const { search, category, sort } = useSelector((state) => state.products);
  const debouncedSearch = useDebounce(search, 300);

  return (
    <div className="search-filter-bar">
      {/* LEFT: SEARCH */}
      <div className="search-left">
        <AiOutlineSearch size={20} />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
      </div>

      {/* RIGHT: CATEGORY FILTER + SORT */}
      <div className="filter-sort-right">
        {/* Category Filter */}
        <div className="filter-item">
          <BiFilterAlt size={20} />
          <select value={category} onChange={(e) => dispatch(setCategory(e.target.value))}>
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <select value={sort} onChange={(e) => dispatch(setSort(e.target.value))}>
            <option value="none">Sort by Price</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}
