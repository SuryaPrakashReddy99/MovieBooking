package com.bookmyshow.service;

import com.bookmyshow.dto.TheatreDto;
import com.bookmyshow.entity.Theatre;
import com.bookmyshow.repository.TheatreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TheatreServiceImpl implements TheatreService {

    @Autowired
    private TheatreRepository theatreRepository;

    @Override
    public List<Theatre> getAllTheatres() {
        return theatreRepository.findAll();
    }

    @Override
    public Optional<Theatre> getTheatreById(Long id) {
        return theatreRepository.findById(id);
    }

    @Override
    public List<Theatre> searchTheatresByName(String name) {
        return theatreRepository.findByNameContainingIgnoreCase(name);
    }

    @Override
    public Theatre createTheatre(TheatreDto theatreDto) {
        Theatre theatre = new Theatre();
        theatre.setName(theatreDto.getName());
        theatre.setAddress(theatreDto.getAddress());
        theatre.setTotalSeats(theatreDto.getTotalSeats());
        return theatreRepository.save(theatre);
    }

    @Override
    public Optional<Theatre> updateTheatre(Long id, TheatreDto theatreDto) {
        return theatreRepository.findById(id).map(existing -> {
            existing.setName(theatreDto.getName());
            existing.setAddress(theatreDto.getAddress());
            existing.setTotalSeats(theatreDto.getTotalSeats());
            return theatreRepository.save(existing);
        });
    }

    @Override
    public boolean deleteTheatre(Long id) {
        if (!theatreRepository.existsById(id)) {
            return false;
        }
        theatreRepository.deleteById(id);
        return true;
    }
}
