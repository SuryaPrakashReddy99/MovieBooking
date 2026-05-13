package com.bookmyshow.service;

import com.bookmyshow.dto.MovieDto;
import com.bookmyshow.entity.Movie;
import com.bookmyshow.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MovieServiceImpl implements MovieService {

    @Autowired
    private MovieRepository movieRepository;

    @Override
    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    @Override
    public Optional<Movie> getMovieById(Long id) {
        return movieRepository.findById(id);
    }

    @Override
    public List<Movie> getMoviesByGenre(String genre) {
        return movieRepository.findByGenreIgnoreCase(genre);
    }

    @Override
    public List<Movie> searchMoviesByTitle(String title) {
        return movieRepository.findByTitleContainingIgnoreCase(title);
    }

    @Override
    public Movie createMovie(MovieDto movieDto) {
        Movie movie = new Movie();
        movie.setTitle(movieDto.getTitle());
        movie.setDescription(movieDto.getDescription());
        movie.setGenre(movieDto.getGenre());
        movie.setDurationMinutes(movieDto.getDurationMinutes());
        movie.setImageUrl(movieDto.getImageUrl());
        movie.setLanguage(movieDto.getLanguage());
        movie.setRating(movieDto.getRating());
        return movieRepository.save(movie);
    }

    @Override
    public Optional<Movie> updateMovie(Long id, MovieDto movieDto) {
        return movieRepository.findById(id).map(existing -> {
            existing.setTitle(movieDto.getTitle());
            existing.setDescription(movieDto.getDescription());
            existing.setGenre(movieDto.getGenre());
            existing.setDurationMinutes(movieDto.getDurationMinutes());
            if (movieDto.getImageUrl() != null) existing.setImageUrl(movieDto.getImageUrl());
            if (movieDto.getLanguage() != null) existing.setLanguage(movieDto.getLanguage());
            if (movieDto.getRating()   != null) existing.setRating(movieDto.getRating());
            return movieRepository.save(existing);
        });
    }

    @Override
    public boolean deleteMovie(Long id) {
        if (!movieRepository.existsById(id)) {
            return false;
        }
        movieRepository.deleteById(id);
        return true;
    }
}
