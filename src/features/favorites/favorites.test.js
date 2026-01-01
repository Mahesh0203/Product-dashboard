import favoritesReducer, { addFavorite, removeFavorite } from "./favoritesSlice";

test("add favorite", () => {
    const state = [];
    const product = { id: 1, title: "Test" };
    const newState = favoritesReducer(state, addFavorite(product));
    expect(newState.length).toBe(1);
});

test("remove favorite", () => {
    const state = [{ id: 1, title: "Test" }];
    const newState = favoritesReducer(state, removeFavorite(1));
    expect(newState.length).toBe(0);
});