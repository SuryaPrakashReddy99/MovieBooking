package com.bookmyshow.controller;

import com.bookmyshow.dto.TheatreDto;
import com.bookmyshow.entity.Theatre;
import com.bookmyshow.service.TheatreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theatres")
public class TheatreController {

    @Autowired
    private TheatreService theatreService;

    // GET /api/theatres
    @GetMapping
    public List<Theatre> getAllTheatres() {
        return theatreService.getAllTheatres();
    }

    // GET /api/theatres/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Theatre> getTheatreById(@PathVariable Long id) {
        return theatreService.getTheatreById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/theatres/search?name=xyz
    @GetMapping("/search")
    public List<Theatre> searchTheatres(@RequestParam String name) {
        return theatreService.searchTheatresByName(name);
    }

    // POST /api/theatres
    @PostMapping
    public ResponseEntity<Theatre> createTheatre(@RequestBody TheatreDto theatreDto) {
        Theatre created = theatreService.createTheatre(theatreDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // PUT /api/theatres/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Theatre> updateTheatre(@PathVariable Long id, @RequestBody TheatreDto theatreDto) {
        return theatreService.updateTheatre(id, theatreDto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/theatres/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTheatre(@PathVariable Long id) {
        if (theatreService.deleteTheatre(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
