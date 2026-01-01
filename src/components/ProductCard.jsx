import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../features/favorites/favoritesSlice";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);
  const isFavorited = favorites.find((p) => p.id === product.id);

  const handleFavorite = () => {
    if (isFavorited) dispatch(removeFavorite(product.id));
    else dispatch(addFavorite(product));
  };

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={handleFavorite}>
        {isFavorited ? <AiFillHeart color="red" /> : <AiOutlineHeart />}
        Favorite
      </button>
    </div>
  );
}
