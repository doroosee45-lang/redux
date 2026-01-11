import React from "react";
import { useDispatch } from "react-redux";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { deleteMovie } from "../features/movies/moviesSlice";
import EditMovie from "./EditMovie";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  return (
    <Card className="movie-card shadow-lg border-0 h-100">
      <div className="movie-image-wrapper">
        <img src={movie.image} alt={movie.title} className="movie-image" />
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title className="movie-title">{movie.title}</Card.Title>
        <Card.Text className="movie-description">{movie.description}</Card.Text>
        <span className="movie-rating">⭐ {movie.rating}</span>

        <div className="movie-actions mt-auto">
          <EditMovie movie={movie} />
          <Button
            className="delete-movie-button"
            onClick={() => dispatch(deleteMovie(movie.id))}
          >
            🗑 Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
