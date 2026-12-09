// 영화 장르
export type Genre =
  | "SF"
  | "드라마"
  | "공포"
  | "액션"
  | "로맨스"
  | "모험"
  | "스릴러";

// 영화 관람 등급
export type AgeRating =
  | "전체 관람가"
  | "12세 이상"
  | "15세 이상"
  | "청소년 관람불가"
  | "미분류";

// 영화 상영 상태
export type ShowStatus = "상영예정" | "상영중" | "상영종료";

// 영화 정보
export type Movie = {
  id: number;
  name: string;
  genre: Genre[];
  ageRating: AgeRating;
  showStatus: ShowStatus;
  cast: CastMember[];
  reviews: Review[];
  releaseYear: number;
  runtime: number;
  directors: string[];
  posterImage: string;
};

// 출연진 정보
export type CastMember = {
  id: number;
  name: string;
};

// 관람객 리뷰 정보
export type Review = {
  id: number;
  movieId: number;
  nickname: string;
  rating: number;
  content: string;
};

// 리뷰 작성 폼
export type ReviewInput = {
  nickname: string;
  rating: number;
  content: string;
};
