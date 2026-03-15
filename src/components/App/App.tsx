import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { searchMovies } from "../../services/movieService";
import { Movie } from "../../types/movie";
import SearchBar from "../SearchBar/SearchBar";
import { Toaster } from "react-hot-toast";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import css from "./App.module.css";


const App = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const { data, isLoading, isError } = useQuery({
    queryFn: () => searchMovies(query, page),
    queryKey: ["movies", query, page],
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });
  const movies = data?.movies ?? [];
  const totalPages = data?.total_pages ?? 0;
  useEffect(() => {
    if (!isLoading && !isError && query !== "" && movies.length === 0) {
    toast.error("No movies found for your request.");
  }
  }, [isLoading, isError, query, movies.length])
  const handleSubmit = (newQuery: string) => {
    setQuery(newQuery);
    setPage(1);
  };

  return (
    <>
      <SearchBar onSubmit={handleSubmit} />
      <Toaster />
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
      {isError && <ErrorMessage />}
      {isLoading && <Loader />}
      {totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {movies.length > 0 && (
        <MovieGrid
          movies={movies}
          onSelect={(movie) => setSelectedMovie(movie)}
        />
      )}
    </>
  );
};

export default App;
