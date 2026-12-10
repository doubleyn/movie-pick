import type { Movie } from "../../types/movie";

type Props = {
  movie: Movie;
};

const MovieInfo = ({ movie }: Props) => {
  return (
    <section className="flex gap-x-8">
      <img
        src="https://i.namu.wiki/i/WbS7Zos7ADv8LBPnkGenSC5j9J5mvDA0pw457M40FCpVHe7W-bSyTKczfpvHGnh8KhzxT_2z6hS5bIV8IcoWw6x7RiY1xMKR4WQIt-kQO76RYufK_Q6JFfiJKFJtdyDx_Tn3blDbrEyY1AQDqDIfFQ.webp"
        className=" w-60 rounded-xl"
        alt={movie.name}
      />

      <div className="flex flex-col gap-4 text-gray-300 tracking-tight">
        <div className="flex gap-1 font-medium">
          <div className="px-2 py-1 bg-blue-500 rounded-full text-sm">
            {movie.ageRating}
          </div>
          <div className="px-2 py-1 bg-amber-500 text-gray-800 rounded-full text-sm">
            {movie.showStatus}
          </div>
        </div>

        <h2 className="text-3xl text-white font-semibold tracking-tighter">
          {movie.name}
        </h2>

        <p>
          {movie.releaseYear} · {movie.genre[0]} · {movie.runtime}분
        </p>

        <p className="space-x-2">
          감독{" "}
          {movie.directors.map((director) => (
            <span>{director}</span>
          ))}
        </p>

        <p className="text-lg">⭐ 4.7</p>
      </div>
    </section>
  );
};

export default MovieInfo;
