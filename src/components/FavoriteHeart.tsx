type Props = {
  size?: HeartSize;
  id: number;
  favorite: boolean;
  toggleFavorite: (targetId: number) => void;
};

type HeartSize = "md" | "lg";

const FavoriteHeart = ({
  size = "md",
  id,
  favorite,
  toggleFavorite,
}: Props) => {
  return (
    <button
      type="button"
      className={`${size == "lg" ? "text-3xl" : "text-2xl"} cursor-pointer`}
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(id);
      }}
    >
      <span className="py-2 px-1 inline-block hover:scale-110 active:scale-90 transition duration-150">
        {favorite ? "❤️" : "🤍"}
      </span>
    </button>
  );
};

export default FavoriteHeart;
