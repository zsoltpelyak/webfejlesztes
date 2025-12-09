package hu.zsoltpelyak.zeneeloado.controller;

import hu.zsoltpelyak.zeneeloado.model.Song;
import hu.zsoltpelyak.zeneeloado.service.SongService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/songs")
public class SongController {

    private final SongService songService;

    public SongController(SongService songService) {
        this.songService = songService;
    }

    @GetMapping
    public List<Song> getAllSongs() {
        return songService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Song> getSongById(@PathVariable Long id) {
        Song song = songService.findById(id);
        if (song == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(song);
    }

    @PostMapping
    public Song createSong(@RequestBody Song song) {
        return songService.save(song);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Song> updateSong(@PathVariable Long id,
                                           @RequestBody Song updated) {
        Song existing = songService.findById(id);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        existing.setTitle(updated.getTitle());
        existing.setYear(updated.getYear());
        existing.setGenre(updated.getGenre());

        Song saved = songService.save(existing);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSong(@PathVariable Long id) {
        Song existing = songService.findById(id);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        songService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{songId}/artists/{artistId}")
    public ResponseEntity<Song> addArtistToSong(@PathVariable Long songId,
                                                @PathVariable Long artistId) {
        Song result = songService.addArtistToSong(songId, artistId);
        if (result == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(result);
    }
    @DeleteMapping("/{songId}/artists/{artistId}")
    public ResponseEntity<Song> removeArtistFromSong(@PathVariable Long songId,
                                                     @PathVariable Long artistId) {
        Song result = songService.removeArtistFromSong(songId, artistId);
        if (result == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(result);
    }
}
