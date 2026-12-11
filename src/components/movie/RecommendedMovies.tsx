import type { Movie } from "../../types/movie";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
  selectMovie: (movieId: number) => void;

  favoriteIds: number[];
  toggleFavorite: (targetId: number) => void;
};

const RecommendedMovies = ({
  movies,
  selectMovie,
  favoriteIds,
  toggleFavorite,
}: Props) => (
  <section className="mt-4">
    <h3 className="text-white text-2xl font-medium tracking-tight my-3">
      추천 영화
    </h3>

    <div className="grid grid-cols-3 gap-3">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          favorite={favoriteIds.includes(movie.id)}
          toggleFavorite={toggleFavorite}
          onClick={() => selectMovie(movie.id)}
        />
      ))}
    </div>
  </section>
);

export default RecommendedMovies;
