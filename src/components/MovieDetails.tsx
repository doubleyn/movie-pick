import CastList from "./movie/CastList";
import MovieInfo from "./movie/MovieInfo";
import RecommendedMovies from "./movie/RecommendedMovies";
import ReviewList from "./movie/ReviewList";
import Synopsis from "./movie/Synopsis";
import type { Movie } from "../types/movie";

type Props = {
  movies: Movie[];
  selectedId: number;
  likedMovieIds: number[];
  selectMovie: (movieId: number) => void;
};

const MovieDetails = ({
  movies,
  selectedId,
  likedMovieIds,
  selectMovie,
}: Props) => {
  const mainMovie = movies.find((movie) => movie.id === selectedId);
  const restMovies = movies.filter((movie) => movie.id !== selectedId);

  if (!mainMovie) return <p>해당 영화 정보가 없어요</p>;

  return (
    <main className="p-4">
      <MovieInfo
        movie={mainMovie}
        liked={likedMovieIds.includes(mainMovie.id)}
      />
      <Synopsis />
      <CastList />
      <ReviewList />
      <RecommendedMovies
        movies={restMovies}
        likedMovieIds={likedMovieIds}
        selectMovie={selectMovie}
      />
    </main>
  );
};

export default MovieDetails;
