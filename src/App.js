import React from "react";
import { useSelector } from "react-redux";
import MovieCard from "./components/MovieCard";
import AddMovie from "./components/AddMovie";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  const movies = useSelector((state) => state.movies);

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "1rem" }}>Movies App</h1>
      <AddMovie />
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default App;
