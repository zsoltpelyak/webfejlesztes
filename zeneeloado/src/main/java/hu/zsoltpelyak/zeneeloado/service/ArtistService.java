package hu.zsoltpelyak.zeneeloado.service;

import hu.zsoltpelyak.zeneeloado.model.Artist;

import java.util.List;

public interface ArtistService {

    Artist save(Artist artist);

    List<Artist> findAll();

    Artist findById(Long id);

    void deleteById(Long id);
}
