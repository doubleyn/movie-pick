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
      <div className="grid grid-cols-1 gap-3 mb-4 sm:grid-cols-2 md:grid-cols-3">
        {reviews.length === 0 ? (
          <p className="col-span-full text-gray-400">
            아직 등록된 리뷰가 없어요.
          </p>
        ) : (
          reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-xl bg-[#222939] p-5 text-white"
            >
              <div className="mb-4 text-lg tracking-tight">
                <span className="text-amber-300">
                  {"⭐".repeat(review.rating)}
                </span>
                <span className="opacity-25">
                  {"⭐".repeat(5 - review.rating)}
                </span>
              </div>
              <p className="mb-2 whitespace-pre-wrap wrap-anywhere text-sm text-gray-300">
                {review.content}
              </p>
              <p className="mt-auto wrap-anywhere text-xs text-gray-500">
                {review.nickname}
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
