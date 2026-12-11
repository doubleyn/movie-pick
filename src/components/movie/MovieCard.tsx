import type { Movie } from "../../types/movie";
import { average } from "../../utils/utils";
import { useToggle } from "../../hooks/useToggle";

type Props = {
  movie: Movie;
  onClick?: () => void;
};

const MovieCard = ({ movie, onClick }: Props) => {
  const { on: liked, toggle: toggleLiked } = useToggle();

  const movieGenreTop3 = movie.genre.slice(0, 3).join(", ");
  const avgRating =
    movie.reviews.length === 0
      ? "리뷰 없음"
      : average(movie.reviews.map((r) => r.rating)).toFixed(2);

  return (
    <article
      className="flex flex-col flex-1 rounded-2xl overflow-hidden bg-[#222939] text-white hover:opacity-80 hover:translate-y-1 transition duration-200 cursor-pointer"
      onClick={onClick}
    >
      <img
        src={movie.posterImage}
        alt={`${movie.name} 포스터 이미지`}
        className="aspect-square object-cover object-bottom"
      />

      <div className="p-3">
        <strong>{movie.name}</strong>
        <p className=" text-gray-400">
          {movieGenreTop3} · {movie.runtime}분
        </p>

        <div className="flex justify-between items-center mt-1">
          <span className="text-amber-300 text-lg font-medium">
            ⭐ {avgRating}
          </span>
          <button
            type="button"
            className="text-2xl cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              toggleLiked();
            }}
          >
            <span className="inline-block active:scale-90 transition duration-150">
              {liked ? "❤️" : "🤍"}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;
