import type { Movie } from "../types/movie";

type Props = {
  movie: Movie;
};

const MovieCard = ({ movie }: Props) => {
  const movieGenreTop2 = movie.genre.slice(0, 3).join(", ");

  return (
    <article className="flex flex-col flex-1 rounded-2xl overflow-hidden bg-[#222939]">
      <img
        src={movie.posterImage}
        alt={`${movie.name} 포스터 이미지`}
        className="aspect-square object-cover object-bottom"
      />

      <div className="p-3">
        <strong>{movie.name}</strong>
        <p className=" text-gray-400">
          {movieGenreTop2} · {movie.runtime}분
        </p>
      </div>
    </article>
  );
};

export default MovieCard;
