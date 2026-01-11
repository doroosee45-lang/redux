import { createSlice } from "@reduxjs/toolkit";

const moviesSlice = createSlice({
  name: "movies",
  initialState: [
    {
      id: 1,
      title: "Inception",
      description: "Un film de rêve",
      rating: 8,
      image: "https://i.ytimg.com/vi/texlFP5mrtw/hqdefault.jpg", // image par défaut
    },
    {
      id: 2,
      title: "Interstellar",
      description: "Un film de science-fiction",
      rating: 9,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy2P0Eu59kA849Xex1IvAUtvTHF1hYwMgKAg&s", // image par défaut
    },
  ],
  reducers: {
    addMovie: (state, action) => {
      // Ajout du film avec image
      state.push({
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        rating: parseFloat(action.payload.rating),
        image: action.payload.image || "https://via.placeholder.com/500x750?text=No+Image",
      });
    },
    deleteMovie: (state, action) => {
      return state.filter((movie) => movie.id !== action.payload);
    },
    editMovie: (state, action) => {
      const { id, title, description, rating, image } = action.payload;
      const movie = state.find((movie) => movie.id === id);
      if (movie) {
        movie.title = title;
        movie.description = description;
        movie.rating = parseFloat(rating);
        movie.image = image || "https://via.placeholder.com/500x750?text=No+Image";
      }
    },
  },
});

export const { addMovie, deleteMovie, editMovie } = moviesSlice.actions;
export default moviesSlice.reducer;
