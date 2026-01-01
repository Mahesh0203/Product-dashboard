import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addFavorite } from "../features/favorites/favoritesSlice";

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === Number(id))
  );
  const dispatch = useDispatch();

  if (!product) return <p>Product not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} style={{ width: "300px" }} />
      <p><strong>Price:</strong> ${product.price}</p>
      <p>{product.description}</p>
      <button onClick={() => dispatch(addFavorite(product))}>
        ❤️ Add to Favorites
      </button>
    </div>
  );
}
