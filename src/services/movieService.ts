import axios from "axios"
import { Movie } from '../types/movie'

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export const searchMovies = async (
    query: string,
    page: number
): Promise<{ movies: Movie[]; total_pages: number }> => {
    const response = await axios.get<{ results: Movie[]; total_pages: number }>(
        "https://api.themoviedb.org/3/search/movie",
        {
            params: {
                query,
                page,
            },

            headers: {
                Authorization: `Bearer ${TOKEN}`,
            },
        }
    );
    return {
        movies: response.data.results,
        total_pages: response.data.total_pages,
    };
}