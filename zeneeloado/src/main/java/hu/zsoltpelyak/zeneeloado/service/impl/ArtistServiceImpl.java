package hu.zsoltpelyak.zeneeloado.service.impl;

import hu.zsoltpelyak.zeneeloado.model.Artist;
import hu.zsoltpelyak.zeneeloado.model.Song;
import hu.zsoltpelyak.zeneeloado.repository.ArtistRepository;
import hu.zsoltpelyak.zeneeloado.repository.SongRepository;
import hu.zsoltpelyak.zeneeloado.service.ArtistService;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class ArtistServiceImpl implements ArtistService {

    private final ArtistRepository artistRepository;
    private final SongRepository songRepository;

    public ArtistServiceImpl(ArtistRepository artistRepository,
                             SongRepository songRepository) {
        this.artistRepository = artistRepository;
        this.songRepository = songRepository;
    }

    @Override
    public Artist save(Artist artist) {
        return artistRepository.save(artist);
    }

    @Override
    public List<Artist> findAll() {
        return artistRepository.findAll();
    }

    @Override
    public Artist findById(Long id) {
        return artistRepository.findById(id).orElse(null);
    }

    //ELŐADÓ TÖRLÉSE:
    @Override
    @Transactional
    public void deleteById(Long id) {
        Artist artist = artistRepository.findById(id).orElse(null);
        if (artist == null) {
            return;
        }

        Set<Song> songs = new HashSet<>(artist.getSongs());

        for (Song song : songs) {
            if (song.getArtists().size() == 1) {
                songRepository.delete(song);
            } else {
                song.getArtists().remove(artist);
                songRepository.save(song);
            }
        }

        artistRepository.delete(artist);
    }
}
