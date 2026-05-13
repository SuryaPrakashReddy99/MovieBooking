package com.bookmyshow.service;

import com.bookmyshow.dto.ShowDto;
import com.bookmyshow.entity.Movie;
import com.bookmyshow.entity.Show;
import com.bookmyshow.entity.Theatre;
import com.bookmyshow.repository.MovieRepository;
import com.bookmyshow.repository.ShowRepository;
import com.bookmyshow.repository.TheatreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ShowServiceImpl implements ShowService {

    @Autowired
    private ShowRepository showRepository;

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private TheatreRepository theatreRepository;

    @Override
    public List<Show> getAllShows() {
        return showRepository.findAll();
    }

    @Override
    public Optional<Show> getShowById(Long id) {
        return showRepository.findById(id);
    }

    @Override
    public List<Show> getShowsByMovie(Long movieId) {
        return showRepository.findByMovieId(movieId);
    }

    @Override
    public List<Show> getShowsByTheatre(Long theatreId) {
        return showRepository.findByTheatreId(theatreId);
    }

    @Override
    public Show createShow(ShowDto showDto) {
        Movie movie = movieRepository.findById(showDto.getMovieId())
                .orElseThrow(() -> new RuntimeException("Movie not found with id: " + showDto.getMovieId()));
        Theatre theatre = theatreRepository.findById(showDto.getTheatreId())
                .orElseThrow(() -> new RuntimeException("Theatre not found with id: " + showDto.getTheatreId()));

        Show show = new Show();
        show.setMovie(movie);
        show.setTheatre(theatre);
        show.setStartTime(showDto.getStartTime());
        show.setEndTime(showDto.getEndTime());
        show.setAvailableSeats(showDto.getAvailableSeats());
        return showRepository.save(show);
    }

    @Override
    public Optional<Show> updateShow(Long id, ShowDto showDto) {
        return showRepository.findById(id).map(existing -> {
            if (showDto.getMovieId() != null) {
                Movie movie = movieRepository.findById(showDto.getMovieId())
                        .orElseThrow(() -> new RuntimeException("Movie not found with id: " + showDto.getMovieId()));
                existing.setMovie(movie);
            }
            if (showDto.getTheatreId() != null) {
                Theatre theatre = theatreRepository.findById(showDto.getTheatreId())
                        .orElseThrow(() -> new RuntimeException("Theatre not found with id: " + showDto.getTheatreId()));
                existing.setTheatre(theatre);
            }
            if (showDto.getStartTime() != null) existing.setStartTime(showDto.getStartTime());
            if (showDto.getEndTime() != null) existing.setEndTime(showDto.getEndTime());
            if (showDto.getAvailableSeats() != null) existing.setAvailableSeats(showDto.getAvailableSeats());
            return showRepository.save(existing);
        });
    }

    @Override
    public boolean deleteShow(Long id) {
        if (!showRepository.existsById(id)) {
            return false;
        }
        showRepository.deleteById(id);
        return true;
    }
}
