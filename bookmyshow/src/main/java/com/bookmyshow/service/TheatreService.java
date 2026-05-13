package com.bookmyshow.service;

import com.bookmyshow.dto.TheatreDto;
import com.bookmyshow.entity.Theatre;

import java.util.List;
import java.util.Optional;

public interface TheatreService {
    List<Theatre> getAllTheatres();
    Optional<Theatre> getTheatreById(Long id);
    List<Theatre> searchTheatresByName(String name);
    Theatre createTheatre(TheatreDto theatreDto);
    Optional<Theatre> updateTheatre(Long id, TheatreDto theatreDto);
    boolean deleteTheatre(Long id);
}
