import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";
import SearchFilterBar from "../components/SearchFilterBar";
import Loader from "../components/Loader";

export default function ProductListPage() {
  const dispatch = useDispatch();
  const { items, status, search, category, sort } = useSelector(
    (state) => state.products
  );

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    const cats = [...new Set(items.map((p) => p.category))];
    setCategories(cats);
  }, [items]);

  // Filter + sort products
  let filtered = items.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "all") {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (sort === "asc") {
    filtered = filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "desc") {
    filtered = filtered.sort((a, b) => b.price - a.price);
  }

  if (status === "loading") return <Loader />;

  return (
    <>
      <SearchFilterBar categories={categories} />

      {/*  ONLY PRODUCTS SCROLL */}
      <div className="products-scroll">
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
