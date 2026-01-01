import { useDispatch } from "react-redux";
import { setCategory, setSort } from "../features/products/productsSlice";
import { BiFilterAlt } from "react-icons/bi";
import { MdArrowDropDown } from "react-icons/md";

export default function FilterBar({ categories }) {
  const dispatch = useDispatch();

  return (
    <div className="filter-sort-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <BiFilterAlt size={20} />
        <select onChange={(e) => dispatch(setCategory(e.target.value))}>
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <MdArrowDropDown size={20} />
        <select onChange={(e) => dispatch(setSort(e.target.value))}>
          <option value="none">Sort by Price</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>
    </div>
  );
}
