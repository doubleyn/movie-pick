import CastList from "./movie/CastList";
import MovieInfo from "./movie/MovieInfo";
import RecommendedMovies from "./movie/RecommendedMovies";
import ReviewList from "./movie/ReviewList";
import Synopsis from "./movie/Synopsis";
import type { Movie } from "../types/movie";

type Props = {
  movies: Movie[];
};

const MovieDetails = ({ movies }: Props) => {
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
};

export default MovieDetails;
