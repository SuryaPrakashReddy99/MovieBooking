package com.bookmyshow.service;

import com.bookmyshow.dto.MovieDto;
import com.bookmyshow.entity.Movie;

import java.util.List;
import java.util.Optional;

public interface MovieService {
    List<Movie> getAllMovies();
    Optional<Movie> getMovieById(Long id);
    List<Movie> getMoviesByGenre(String genre);
    List<Movie> searchMoviesByTitle(String title);
    Movie createMovie(MovieDto movieDto);
    Optional<Movie> updateMovie(Long id, MovieDto movieDto);
    boolean deleteMovie(Long id);
}
