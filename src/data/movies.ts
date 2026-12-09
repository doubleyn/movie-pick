import type { Movie } from "../types/movie";

export const movies: Movie[] = [
  {
    id: 1,
    name: "이터널 선샤인",
    genre: ["SF", "드라마", "로맨스"],
    ageRating: "15세 이상",
    showStatus: "상영종료",
    releaseYear: 2004,
    runtime: 108,
    directors: ["미셸 공드리"],
    cast: [
      { id: 1, name: "짐 캐리" },
      { id: 2, name: "케이트 윈슬렛" },
      { id: 3, name: "커스틴 던스트" },
    ],
    reviews: [
      {
        id: 1,
        movieId: 1,
        rating: 5,
        content: "기억을 지워도 다시 사랑하게 된다는 설정이 인상적이다.",
      },
      {
        id: 2,
        movieId: 1,
        rating: 4,
        content: "볼 때마다 다른 감정을 느끼게 되는 영화.",
      },
      {
        id: 3,
        movieId: 1,
        rating: 5,
        content: "사랑과 이별에 대해 깊이 생각하게 된다.",
      },
    ],
  },
  {
    id: 2,
    name: "인터스텔라",
    genre: ["SF", "드라마", "모험"],
    ageRating: "12세 이상",
    showStatus: "상영종료",
    releaseYear: 2014,
    runtime: 169,
    directors: ["크리스토퍼 놀란"],
    cast: [
      { id: 4, name: "매튜 맥커너히" },
      { id: 5, name: "앤 해서웨이" },
      { id: 6, name: "제시카 차스테인" },
    ],
    reviews: [
      {
        id: 4,
        movieId: 2,
        rating: 5,
        content: "우주의 광활함과 인간의 사랑을 동시에 느낄 수 있다.",
      },
      {
        id: 5,
        movieId: 2,
        rating: 5,
        content: "영상미와 음악이 압도적이다.",
      },
      {
        id: 6,
        movieId: 2,
        rating: 4,
        content: "과학적 설정은 어렵지만 몰입감이 뛰어나다.",
      },
    ],
  },
  {
    id: 3,
    name: "인셉션",
    genre: ["SF", "액션", "스릴러"],
    ageRating: "12세 이상",
    showStatus: "상영종료",
    releaseYear: 2010,
    runtime: 148,
    directors: ["크리스토퍼 놀란"],
    cast: [
      { id: 7, name: "레오나르도 디카프리오" },
      { id: 8, name: "조셉 고든 레빗" },
      { id: 9, name: "킬리언 머피" },
    ],
    reviews: [
      {
        id: 7,
        movieId: 3,
        rating: 5,
        content: "꿈속의 꿈이라는 독창적인 세계관이 매력적이다.",
      },
      {
        id: 8,
        movieId: 3,
        rating: 4,
        content: "한 번 보고는 모든 내용을 이해하기 어렵다.",
      },
      {
        id: 9,
        movieId: 3,
        rating: 5,
        content: "마지막 장면의 여운이 오래 남는다.",
      },
    ],
  },
  {
    id: 4,
    name: "프로젝트 헤일메리",
    genre: ["SF", "모험", "드라마"],
    ageRating: "12세 이상",
    showStatus: "상영중",
    releaseYear: 2026,
    runtime: 156,
    directors: ["필 로드", "크리스토퍼 밀러"],
    cast: [
      { id: 10, name: "라이언 고슬링" },
      { id: 11, name: "산드라 휠러" },
      { id: 12, name: "제임스 오티즈" },
    ],
    reviews: [
      {
        id: 10,
        movieId: 4,
        rating: 5,
        content: "과학적 문제 해결 과정이 흥미롭다.",
      },
      {
        id: 11,
        movieId: 4,
        rating: 4,
        content: "우주 탐험과 우정의 조화가 인상적이다.",
      },
      {
        id: 12,
        movieId: 4,
        rating: 5,
        content: "인류의 생존을 위한 여정이 감동적이다.",
      },
    ],
  },
];
