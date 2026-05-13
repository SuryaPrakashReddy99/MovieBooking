package com.bookmyshow.config;

import com.bookmyshow.entity.Movie;
import com.bookmyshow.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * DataSeeder — inserts sample movies with poster images on first startup.
 * Only runs when the movies table is empty.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private MovieRepository movieRepository;

    @Override
    public void run(String... args) {
        if (movieRepository.count() > 0) return; // already seeded

        Movie[] movies = {
            movie("Inception",
                "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                "Sci-Fi", 148,
                "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
                "English", "8.8"),

            movie("The Dark Knight",
                "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
                "Action", 152,
                "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
                "English", "9.0"),

            movie("Interstellar",
                "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
                "Sci-Fi", 169,
                "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
                "English", "8.6"),

            movie("Avengers: Endgame",
                "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
                "Action", 181,
                "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
                "English", "8.4"),

            movie("The Lion King",
                "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.",
                "Animation", 88,
                "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
                "English", "8.5"),

            movie("Pushpa: The Rise",
                "A laborer rises through the ranks of a red sandalwood smuggling syndicate, while a cop is determined to bring him down.",
                "Action", 179,
                "https://image.tmdb.org/t/p/w500/uLtVbjvS1O7gXL3QKFZVoGDZ9AC.jpg",
                "Telugu", "7.6"),

            movie("RRR",
                "A fictional story about two legendary revolutionaries and their journey far away from home before they started fighting for their country in the 1920s.",
                "Action", 187,
                "https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0yeF1lgXO.jpg",
                "Telugu", "7.8"),

            movie("KGF: Chapter 2",
                "Rocky's bloodthirsty rage for power has made him the most feared man in the world. But threats emerge from all sides as his allies turn into enemies.",
                "Action", 168,
                "https://image.tmdb.org/t/p/w500/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg",
                "Kannada", "8.2"),

            movie("Pathaan",
                "An Indian spy takes on the leader of a group of mercenaries who have nefarious plans to target his homeland.",
                "Action", 146,
                "https://image.tmdb.org/t/p/w500/pBRRL9hGPBLzqRMPEFpv7tFBFnx.jpg",
                "Hindi", "5.9"),

            movie("Jawan",
                "A high-octane action thriller which outlines that a man is compelled to commit a crime and the consequences he faces.",
                "Action", 169,
                "https://image.tmdb.org/t/p/w500/oB3SJPQ5pMi7eMKFVB6QFkIPHoP.jpg",
                "Hindi", "7.1"),

            movie("Spider-Man: No Way Home",
                "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
                "Action", 148,
                "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
                "English", "8.2"),

            movie("Oppenheimer",
                "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
                "Drama", 180,
                "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
                "English", "8.3")
        };

        for (Movie m : movies) {
            movieRepository.save(m);
        }

        System.out.println("✅ DataSeeder: Inserted " + movies.length + " sample movies.");
    }

    private Movie movie(String title, String description, String genre,
                        int duration, String imageUrl, String language, String rating) {
        Movie m = new Movie();
        m.setTitle(title);
        m.setDescription(description);
        m.setGenre(genre);
        m.setDurationMinutes(duration);
        m.setImageUrl(imageUrl);
        m.setLanguage(language);
        m.setRating(rating);
        return m;
    }
}
