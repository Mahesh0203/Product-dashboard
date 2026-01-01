import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../features/favorites/favoritesSlice";

export default function FavoritesPage() {
  const favorites = useSelector((state) => state.favorites);
  const dispatch = useDispatch();

  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">☆</div>
        <h2>No favorites added yet</h2>
        <p>Start adding products you love to see them here.</p>
      </div>
    );
  }

  return (
    <>
      <h1 style={{ marginBottom: "16px" }}>Favorites</h1>

      <div className="grid">
        {favorites.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <button onClick={() => dispatch(removeFavorite(item.id))}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
