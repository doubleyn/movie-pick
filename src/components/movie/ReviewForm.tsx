import { useState, type SubmitEvent } from "react";
import type { ReviewInput } from "../../types/movie";

type Props = {
  onSubmitReview: (review: ReviewInput) => void;
};

const ReviewForm = ({ onSubmitReview }: Props) => {
  const [nickname, setNickname] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [error, setError] = useState("");

  const submitReview = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nickname.trim() || !reviewText.trim()) {
      setError("닉네임과 리뷰 내용을 모두 입력해주세요.");
      return;
    }

    try {
      onSubmitReview({
        nickname: nickname.trim(),
        rating,
        content: reviewText.trim(),
      });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "오류가 발생했습니다.");
    }

    setNickname("");
    setRating(5);
    setReviewText("");
    setError("");
  };

  return (
    <form
      onSubmit={submitReview}
      className="flex flex-col gap-x-4 gap-y-4 p-4 rounded-xl bg-[#222939] text-white"
    >
      <div className="flex gap-2 ">
        <input
          id="nickname"
          name="nickname"
          placeholder="닉네임"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          className="bg-[#121729] py-1 px-3 rounded-xl"
        />
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="bg-[#121729] py-1 px-3 rounded-xl"
        >
          <option value={5}>{"⭐".repeat(5)}</option>
          <option value={4}>{"⭐".repeat(4)}</option>
          <option value={3}>{"⭐".repeat(3)}</option>
          <option value={2}>{"⭐".repeat(2)}</option>
          <option value={1}>{"⭐".repeat(1)}</option>
        </select>
      </div>

      <textarea
        placeholder="리뷰 내용을 입력하세요"
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        className="bg-[#121729] p-3 rounded-xl"
      />

      {error && <p className="text-red-400">{error}</p>}

      <button
        type="submit"
        className="bg-amber-300 text-gray-800 py-2 px-4 rounded-2xl font-medium"
      >
        리뷰 등록
      </button>
    </form>
  );
};

export default ReviewForm;
