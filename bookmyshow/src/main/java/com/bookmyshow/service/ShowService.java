package com.bookmyshow.service;

import com.bookmyshow.dto.ShowDto;
import com.bookmyshow.entity.Show;

import java.util.List;
import java.util.Optional;

public interface ShowService {
    List<Show> getAllShows();
    Optional<Show> getShowById(Long id);
    List<Show> getShowsByMovie(Long movieId);
    List<Show> getShowsByTheatre(Long theatreId);
    Show createShow(ShowDto showDto);
    Optional<Show> updateShow(Long id, ShowDto showDto);
    boolean deleteShow(Long id);
}
