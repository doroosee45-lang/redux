import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { editMovie } from "../features/movies/moviesSlice";
import "./EditMovie.css";

const EditMovie = ({ movie }) => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(movie.title);
  const [description, setDescription] = useState(movie.description);
  const [rating, setRating] = useState(movie.rating);
  const [image, setImage] = useState(movie.image);
  const [showModal, setShowModal] = useState(false);

  const handleSave = () => {
    dispatch(editMovie({ id: movie.id, title, description, rating, image }));
    setShowModal(false);
  };

  return (
    <>
      <button className="edit-movie-button" onClick={() => setShowModal(true)}>
        ✏️ Edit
      </button>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>
              ×
            </button>
            <h2 className="modal-title">Edit Movie</h2>

            <input
              type="text"
              className="modal-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Movie Title"
            />

            <textarea
              className="modal-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Movie Description"
            />

            <input
              type="number"
              className="modal-input"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              placeholder="Rating (0-10)"
              min="0"
              max="10"
              step="0.1"
            />

            <input
              type="text"
              className="modal-input"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Image URL (optional)"
            />

            <div className="modal-buttons">
              <button
                className="save-button"
                onClick={handleSave}
                disabled={!title || !description || !rating}
              >
                Save
              </button>
              <button className="cancel-button" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditMovie;
