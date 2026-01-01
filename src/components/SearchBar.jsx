import { useDispatch } from "react-redux";
import { setSearch } from "../features/products/productsSlice";
import { AiOutlineSearch } from "react-icons/ai";

export default function SearchBar() {
  const dispatch = useDispatch();

  return (
    <div className="search-bar">
      <AiOutlineSearch size={20} />
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
    </div>
  );
}
