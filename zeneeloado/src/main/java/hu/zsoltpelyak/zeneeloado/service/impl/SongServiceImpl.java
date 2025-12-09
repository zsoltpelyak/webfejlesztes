package hu.zsoltpelyak.zeneeloado.service.impl;

import hu.zsoltpelyak.zeneeloado.model.Artist;
import hu.zsoltpelyak.zeneeloado.model.Song;
import hu.zsoltpelyak.zeneeloado.repository.ArtistRepository;
import hu.zsoltpelyak.zeneeloado.repository.SongRepository;
import hu.zsoltpelyak.zeneeloado.service.SongService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SongServiceImpl implements SongService {

    private final SongRepository songRepository;
    private final ArtistRepository artistRepository;

    public SongServiceImpl(SongRepository songRepository,
                           ArtistRepository artistRepository) {
        this.songRepository = songRepository;
        this.artistRepository = artistRepository;
    }

    @Override
    public Song save(Song song) {
        return songRepository.save(song);
    }

    @Override
    public List<Song> findAll() {
        return songRepository.findAll();
    }

    @Override
    public Song findById(Long id) {
        return songRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteById(Long id) {
        songRepository.deleteById(id);
    }

    @Override
    public Song addArtistToSong(Long songId, Long artistId) {
        Song song = songRepository.findById(songId).orElse(null);
        Artist artist = artistRepository.findById(artistId).orElse(null);

        if (song == null || artist == null) {
            return null;
        }

        song.getArtists().add(artist);
        artist.getSongs().add(song);

        artistRepository.save(artist);
        return songRepository.save(song);
    }
    @Override
    public Song removeArtistFromSong(Long songId, Long artistId) {
        Song song = songRepository.findById(songId).orElse(null);
        Artist artist = artistRepository.findById(artistId).orElse(null);

        if (song == null || artist == null) {
            return null;
        }

        if (song.getArtists().contains(artist)) {
            song.getArtists().remove(artist);
        }
        if (artist.getSongs().contains(song)) {
            artist.getSongs().remove(song);
        }

        artistRepository.save(artist);
        return songRepository.save(song);
    }

}
