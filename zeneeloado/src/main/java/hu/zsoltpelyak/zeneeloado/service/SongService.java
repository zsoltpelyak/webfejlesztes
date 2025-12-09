package hu.zsoltpelyak.zeneeloado.service;

import hu.zsoltpelyak.zeneeloado.model.Song;

import java.util.List;

public interface SongService {

    Song save(Song song);

    List<Song> findAll();

    Song findById(Long id);

    void deleteById(Long id);

    Song addArtistToSong(Long songId, Long artistId);

    Song removeArtistFromSong(Long songId, Long artistId);
}
