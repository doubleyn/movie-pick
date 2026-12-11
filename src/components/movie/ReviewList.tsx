import { useState } from "react";
import type { Review } from "../../types/movie";
import ReviewForm from "./ReviewForm";

type Props = {
  movieId: number;
};

const ReviewList = ({ movieId }: Props) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  return (
    <section id="review">
      <h3 className="text-white text-2xl font-medium tracking-tight my-3">
        관객 리뷰
      </h3>

      {/* 리뷰 목록 */}
      <div className="flex flex-col gap-3 mb-4">
        {reviews.length === 0 ? (
          <p className="text-gray-400">아직 등록된 리뷰가 없어요.</p>
        ) : (
          reviews.map((review) => (
            <article
              key={review.id}
              className="p-4 rounded-xl bg-[#222939] text-white"
            >
              <div className="flex justify-between gap-2">
                <strong>{review.nickname}</strong>
                <span className="text-amber-300">⭐ {review.rating} / 5</span>
              </div>
              <p className="mt-2 whitespace-pre-wrap wrap-anywhere text-gray-300">
                {review.content}
              </p>
            </article>
          ))
        )}
      </div>

      {/* 리뷰 등록 */}
      <ReviewForm
        onSubmitReview={(review) =>
          setReviews((prev) => [
            ...prev,
            { ...review, id: prev.length + 1, movieId },
          ])
        }
      />
    </section>
  );
};

export default ReviewList;
