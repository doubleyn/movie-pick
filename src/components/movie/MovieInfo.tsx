import type { Movie } from "../../types/movie";
import { average } from "../../utils/utils";
import FavoriteHeart from "../FavoriteHeart";

type Props = {
  movie: Movie;
  favorite: boolean;
  toggleFavorite: (movieId: number) => void;
};

const MovieInfo = ({ movie, favorite, toggleFavorite }: Props) => {
  const avgRating = average(
    movie.reviews.map((review) => review.rating),
  ).toFixed(2);

  return (
    <section className="flex flex-col sm:flex-row items-start sm:items-end gap-x-8 gap-y-4">
      <img
        src={movie.posterImage}
        className="sm:w-60 rounded-xl aspect-9/13 object-cover"
        alt={movie.name}
      />

      <div className="flex flex-col items-start sm:justify-start gap-4 text-gray-300 tracking-tight">
        <div className="flex gap-1 font-medium">
          <div className="px-2 py-1 bg-blue-500 rounded-full text-sm">
            {movie.ageRating}
          </div>
          <div className="px-2 py-1 bg-amber-500 text-gray-800 rounded-full text-sm">
            {movie.showStatus}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <h2 className="text-3xl text-white font-semibold tracking-tighter">
            {movie.name}
          </h2>

          <FavoriteHeart
            size="lg"
            id={movie.id}
            favorite={favorite}
            toggleFavorite={() => toggleFavorite(movie.id)}
          />
        </div>

        <div className="text-gray-300">
          <p>
            {movie.releaseYear} · {movie.genre[0]} · {movie.runtime}분
          </p>

          <p className="space-x-2">
            감독{" "}
            {movie.directors.map((director) => (
              <span key={director}>{director}</span>
            ))}
          </p>
        </div>

        <p className="text-sm text-gray-400">
          <span className="text-amber-400 text-2xl font-bold">
            ⭐ {avgRating}
          </span>{" "}
          / 5 (리뷰 {movie.reviews.length}개)
        </p>
      </div>
    </section>
  );
};

export default MovieInfo;
