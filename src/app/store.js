import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/movies/moviesSlice"

export const store = configureStore({
  reducer: {
    movies: todoReducer,
  },
});

export default store;
