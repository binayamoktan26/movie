import React from "react";

export const MovieCard = ({ searchMovie, deleteFunc, handleOnAddToList }) => {
  const { Poster, Title, imdbRating, Plot, mood, imdbID } = searchMovie;
  // const Poster = "https://www.omdbapi.com/src/poster.jpg";
  // console.log(searchMovie);
  return (
    <div className="container">
      <div className="row text-dark border rounded p-3 movie-card-item">
        <div className="col-md">
          <img src={Poster} alt="" />
        </div>
        <div className="col-md">
          <h3> {Title}</h3>
          <p>{imdbRating}</p>
          <p>{Plot?.slice(0, 70)}...</p>

          {!mood && (
            <div className="d-flex justify-content-between gap-2">
              <button
                onClick={() => {
                  handleOnAddToList("drama");
                }}
                className="btn btn-warning flex-grow-1 "
              >
                Drama
              </button>
              <button
                onClick={() => {
                  handleOnAddToList("action");
                }}
                className="btn btn-info flex-grow-1   "
              >
                Action
              </button>
            </div>
          )}

          <div className="d-grid mt-3">
            <button
              onClick={() => {
                deleteFunc(imdbID);
              }}
              className="btn btn-danger"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
