package com.bookmyshow.dto;

import java.time.LocalDateTime;

public class ShowDto {
    private Long id;
    private Long movieId;
    private Long theatreId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Integer availableSeats;

    public ShowDto() {}

    public ShowDto(Long id, Long movieId, Long theatreId,
                   LocalDateTime startTime, LocalDateTime endTime, Integer availableSeats) {
        this.id = id;
        this.movieId = movieId;
        this.theatreId = theatreId;
        this.startTime = startTime;
        this.endTime = endTime;
        this.availableSeats = availableSeats;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getMovieId() { return movieId; }
    public void setMovieId(Long movieId) { this.movieId = movieId; }

    public Long getTheatreId() { return theatreId; }
    public void setTheatreId(Long theatreId) { this.theatreId = theatreId; }

    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }

    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }

    public Integer getAvailableSeats() { return availableSeats; }
    public void setAvailableSeats(Integer availableSeats) { this.availableSeats = availableSeats; }
}
