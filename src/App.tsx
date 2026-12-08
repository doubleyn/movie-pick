import CastList from "./components/CastList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import Synopsis from "./components/Synopsis";

function App() {
  return (
    <>
      <Header />

      <MovieInfo />
      <Synopsis />
      <CastList />
      <ReviewList />
      <RecommendedMovies />

      <Footer />
    </>
  );
}

export default App;
