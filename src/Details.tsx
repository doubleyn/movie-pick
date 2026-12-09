import CastList from "./components/CastList";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import Synopsis from "./components/Synopsis";
import type { Movie } from "./types/movie";

type Props = {
  movies: Movie[];
};

function Details({ movies }: Props) {
  const [mainMovie, ...restMovies] = movies;

  return (
    <>
      <MovieInfo movie={mainMovie} />
      <Synopsis />
      <CastList />
      <ReviewList />
      <RecommendedMovies />
    </>
  );
}

export default Details;
