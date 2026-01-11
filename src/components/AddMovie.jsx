import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addMovie } from "../features/movies/moviesSlice";
import "./AddMovie.css";

const AddMovie = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState("");

  const handleAdd = () => {
    if (title && description && rating) {
      dispatch(addMovie({ title, description, rating, image }));
      setTitle("");
      setDescription("");
      setRating("");
      setImage("");
    }
  };

  return (
    <div className="add-movie-container">
      <h2 className="add-movie-title">Add New Movie</h2>

      <input
        type="text"
        placeholder="Movie Title"
        className="form-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Movie Description"
        className="form-textarea"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Rating (0-10)"
        className="form-input"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        min="0"
        max="10"
        step="0.1"
      />

      <input
        type="text"
        placeholder="Image URL (optional)"
        className="form-input"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button
        className="add-button"
        onClick={handleAdd}
        disabled={!title || !description || !rating}
      >
        Add Movie
      </button>
    </div>
  );
};

export default AddMovie;
