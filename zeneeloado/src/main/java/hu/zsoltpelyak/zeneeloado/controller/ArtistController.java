package hu.zsoltpelyak.zeneeloado.controller;

import hu.zsoltpelyak.zeneeloado.model.Artist;
import hu.zsoltpelyak.zeneeloado.service.ArtistService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/artists")
public class ArtistController {

    private final ArtistService artistService;

    public ArtistController(ArtistService artistService) {
        this.artistService = artistService;
    }

    //ÖSSZES ELŐADÓ LISTÁZÁSA
    @GetMapping
    public List<Artist> getAllArtists() {
        return artistService.findAll();
    }

    //EGY ELŐADÓ LEKÉRÉSE ID ALAPJÁN
    @GetMapping("/{id}")
    public ResponseEntity<Artist> getArtistById(@PathVariable Long id) {
        Artist artist = artistService.findById(id);
        if (artist == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(artist);
    }

    //ÚJ ELŐADÓ LÉTREHOZÁSA
    @PostMapping
    public Artist createArtist(@RequestBody Artist artist) {
        return artistService.save(artist);
    }

    //ELŐADÓ MÓDOSÍTÁSA
    @PutMapping("/{id}")
    public ResponseEntity<Artist> updateArtist(@PathVariable Long id,
                                               @RequestBody Artist updated) {
        Artist existing = artistService.findById(id);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        existing.setName(updated.getName());
        existing.setCountry(updated.getCountry());

        Artist saved = artistService.save(existing);
        return ResponseEntity.ok(saved);
    }

    //ELŐADÓ TÖRLÉSE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteArtist(@PathVariable Long id) {
        Artist existing = artistService.findById(id);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        artistService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
