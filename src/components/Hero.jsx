import React, { useEffect, useRef, useState } from "react";
import { MovieCard } from "./MovieCard";
import { fetchFromApi } from "../Utils/Axios";
import { randomChar } from "../Utils/randomChar";
export const Hero = ({ addMovieList }) => {
  const [searchMovie, setSearchMovie] = useState({});
  const [bgImg, setBgImg] = useState("");
  const shouldFetchRef = useRef(true);
  const searchRef = useRef("");
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    if (shouldFetchRef.current) {
      fetchMovie(randomChar());
      shouldFetchRef.current = false;
    }
  }, []);
  const fetchMovie = async (str) => {
    const movie = await fetchFromApi(str);
    setSearchMovie(movie);
    setBgImg(movie.Poster);
    setSearching(false);
  };
  const handleOnDelete = () => {
    setSearchMovie({});
    setSearching(true);
  };

  const handleOnMovieSearch = () => {
    const str = searchRef.current.value;
    fetchMovie(str);
    searchRef.current.value = "";
  };

  const handleOnAddToList = (mood) => {
    addMovieList({
      ...searchMovie,
      mood,
 });
    setSearchMovie({});
    setSearching(true);
  };
  const movieStyle = {
    backgroundImage: `url("${bgImg}")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    height: "60vh",
  };
  return (
    <div>
      <nav className=" text-danger py-2 fixed-top">
        <h1 className="container">Movie World</h1>
      </nav>
      {/* hero  */}
      <div
        className="hero d-flex justify-content-center align-items-center text-light"
        style={movieStyle}
      >
        <div className="hero-content">
          <div className={searching ? "form-center" : " form-top"}>
            {searching && (
              <div className="text-center mb-5">
                <h1>Search Millions of Movie</h1>
                <p>Find about the movie </p>
              </div>
            )}

            <div className="input-group mb-5">
              <input
                ref={searchRef}
                onFocus={() => setSearching(true)}
                type="text"
                className="form-control"
                placeholder="Search Movie Name"
                aria-label="Search Movie by Name"
                aria-describedby="button-addon2"
              />
              <button
                onClick={handleOnMovieSearch}
                className="btn btn-danger"
                type="button"
                id="button-addon2"
              >
                Search
              </button>
            </div>
          </div>
          {!searching && (
            <div className="movie-card-display showMovie">
              <MovieCard
                searchMovie={searchMovie}
                deleteFunc={handleOnDelete}
                handleOnAddToList={handleOnAddToList}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
