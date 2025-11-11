export const storeInLocalStorage = (mvArg) => {
  localStorage.setItem("movieList", JSON.stringify(mvArg));
};
export const accessFromLocalStorage = () => {
  const str = localStorage.getItem("movieList");
  return str ? JSON.parse(localStorage.getItem("movieList")) : null;
};
