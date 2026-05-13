package com.bookmyshow.controller;

import com.bookmyshow.dto.ShowDto;
import com.bookmyshow.entity.Show;
import com.bookmyshow.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
public class ShowController {

    @Autowired
    private ShowService showService;

    // GET /api/shows
    @GetMapping
    public List<Show> getAllShows() {
        return showService.getAllShows();
    }

    // GET /api/shows/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Show> getShowById(@PathVariable Long id) {
        return showService.getShowById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/shows/movie/{movieId}
    @GetMapping("/movie/{movieId}")
    public List<Show> getShowsByMovie(@PathVariable Long movieId) {
        return showService.getShowsByMovie(movieId);
    }

    // GET /api/shows/theatre/{theatreId}
    @GetMapping("/theatre/{theatreId}")
    public List<Show> getShowsByTheatre(@PathVariable Long theatreId) {
        return showService.getShowsByTheatre(theatreId);
    }

    // POST /api/shows
    @PostMapping
    public ResponseEntity<Show> createShow(@RequestBody ShowDto showDto) {
        Show created = showService.createShow(showDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // PUT /api/shows/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Show> updateShow(@PathVariable Long id, @RequestBody ShowDto showDto) {
        return showService.updateShow(id, showDto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/shows/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShow(@PathVariable Long id) {
        if (showService.deleteShow(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
