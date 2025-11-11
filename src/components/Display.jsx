import React, { useEffect, useState } from "react";
import { MovieCard } from "./MovieCard";

export const Display = ({ movieList, handleOnDeleteMovie }) => {
  const [displayList, setDisplayList] = useState([]);
  useEffect(() => {
    setDisplayList(movieList);
  }, [movieList]);
  const handleOnFilter = (mood) => {
    if (mood == "all") {
      return setDisplayList(movieList);
    }
    setDisplayList(movieList.filter((mov) => mov.mood == mood));
  };

  // console.log(movieList);
  return (
    <div className="container  mt-5">
      <div className="bg-dark p-3 rounded">
        <div className="row ">
          <div className="col">
            <div className="btn-group" role="group" aria-label="Basic example">
              <button
                onClick={() => handleOnFilter("all")}
                type="button"
                className="btn btn-warning"
              >
                All
              </button>
              <button
                onClick={() => handleOnFilter("drama")}
                type="button"
                className="btn btn-danger"
              >
                Drama
              </button>
              <button
                onClick={() => handleOnFilter("action")}
                type="button"
                className="btn btn-info"
              >
                Action
              </button>
            </div>
          </div>
          <div className="text-light mt-2">
            {displayList.length} Movies are listed
          </div>
        </div>
        <div className="col d-flex justify-content-center gap-4 flex-wrap mt-3">
          {displayList.map((item, i) => (
            <div className="" key={i}>
              <MovieCard searchMovie={item} deleteFunc={handleOnDeleteMovie} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
