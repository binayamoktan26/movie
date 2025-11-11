import { useEffect, useState } from "react";
import "./App.css";
import { Display } from "./components/Display";
import { Hero } from "./components/Hero";
import {
  storeInLocalStorage,
  accessFromLocalStorage,
} from "./Utils/localStore";

function App() {
  const [movieList, setMovieList] = useState([]);
  useEffect(() => {
    const mvList = accessFromLocalStorage();
    mvList?.length && setMovieList(mvList);
  }, []);
  const addMovieList = (movie) => {
    // remove possible duplicate movie
    const tempMovie = movieList.filter((item) => item.imdbID !== movie.imdbID);
    setMovieList([...tempMovie, movie]);
    storeInLocalStorage([...tempMovie, movie]);
  };

  const handleOnDeleteMovie = (imdbID) => {
    confirm("are you sure to delete this movie from the list") &&
      setMovieList(movieList.filter((mv) => mv.imdbID !== imdbID));
  };
  return (
    <>
      <div className="wrapper">
        {/* hero section  */}
        <Hero addMovieList={addMovieList} />
        {/* display section  */}
        <Display
          movieList={movieList}
          handleOnDeleteMovie={handleOnDeleteMovie}
        />
      </div>
    </>
  );
}
export default App;
