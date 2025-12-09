package hu.zsoltpelyak.zeneeloado.repository;

import hu.zsoltpelyak.zeneeloado.model.Artist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArtistRepository extends JpaRepository<Artist, Long> {
}
