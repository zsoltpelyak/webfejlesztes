const API_BASE = '/api';

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupArtistForm();
    setupSongForm();
    setupAssignForm();
    setupUnassignForm();

    loadArtists();
    loadSongs();
});

function setupNavigation() {
    const btnArtists = document.getElementById('nav-artists');
    const btnSongs = document.getElementById('nav-songs');
    const pageArtists = document.getElementById('page-artists');
    const pageSongs = document.getElementById('page-songs');

    btnArtists.addEventListener('click', () => {
        btnArtists.classList.add('active');
        btnSongs.classList.remove('active');
        pageArtists.classList.add('visible');
        pageSongs.classList.remove('visible');
    });

    btnSongs.addEventListener('click', () => {
        btnSongs.classList.add('active');
        btnArtists.classList.remove('active');
        pageSongs.classList.add('visible');
        pageArtists.classList.remove('visible');
    });
}

//ELŐADÓK
function setupArtistForm() {
    const form = document.getElementById('artist-form');
    const cancelBtn = document.getElementById('artist-cancel-btn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('artist-id').value;
        const name = document.getElementById('artist-name').value.trim();
        const country = document.getElementById('artist-country').value.trim();

        const artist = { name, country };

        try {
            if (id) {
                // Update
                await fetch(`${API_BASE}/artists/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(artist)
                });
            } else {
                // Create
                await fetch(`${API_BASE}/artists`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(artist)
                });
            }
            form.reset();
            document.getElementById('artist-id').value = '';
            loadArtists();
            loadArtistsForAssign(); // assign/unassign selectek frissítése
        } catch (err) {
            console.error('Hiba az előadó mentésekor', err);
            alert('Hiba az előadó mentésekor.');
        }
    });

    cancelBtn.addEventListener('click', () => {
        form.reset();
        document.getElementById('artist-id').value = '';
    });
}

async function loadArtists() {
    try {
        const resp = await fetch(`${API_BASE}/artists`);
        if (!resp.ok) throw new Error('Hálózati hiba');
        const artists = await resp.json();
        renderArtistTable(artists);
        loadArtistsForAssign(artists); // assign + unassign selectek feltöltése
    } catch (err) {
        console.error('Hiba az előadók betöltésekor', err);
        alert('Nem sikerült betölteni az előadókat (lehet, hogy nem vagy bejelentkezve?).');
    }
}

function renderArtistTable(artists) {
    const tbody = document.getElementById('artist-table-body');
    tbody.innerHTML = '';

    artists.forEach(artist => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${artist.id}</td>
            <td>${artist.name ?? ''}</td>
            <td>${artist.country ?? ''}</td>
            <td>
                <button class="small" data-action="edit" data-id="${artist.id}">Szerkesztés</button>
                <button class="small danger" data-action="delete" data-id="${artist.id}">Törlés</button>
            </td>
        `;

        tr.querySelector('[data-action="edit"]').addEventListener('click', () => {
            fillArtistForm(artist);
        });

        tr.querySelector('[data-action="delete"]').addEventListener('click', async () => {
            if (confirm(`Biztosan törlöd az előadót: ${artist.name}?`)) {
                await deleteArtist(artist.id);
            }
        });

        tbody.appendChild(tr);
    });
}

function fillArtistForm(artist) {
    document.getElementById('artist-id').value = artist.id;
    document.getElementById('artist-name').value = artist.name ?? '';
    document.getElementById('artist-country').value = artist.country ?? '';
}

async function deleteArtist(id) {
    try {
        const resp = await fetch(`${API_BASE}/artists/${id}`, { method: 'DELETE' });
        if (!resp.ok && resp.status !== 204) {
            throw new Error('Nem sikerült törölni');
        }
        loadArtists();
        loadSongs();
    } catch (err) {
        console.error('Hiba az előadó törlésekor', err);
        alert('Nem sikerült törölni az előadót.');
    }
}

//DALOK
function setupSongForm() {
    const form = document.getElementById('song-form');
    const cancelBtn = document.getElementById('song-cancel-btn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('song-id').value;
        const title = document.getElementById('song-title').value.trim();
        const yearStr = document.getElementById('song-year').value.trim();
        const genre = document.getElementById('song-genre').value.trim();

        const year = yearStr ? parseInt(yearStr, 10) : null;

        const song = { title, year, genre };

        try {
            if (id) {
                await fetch(`${API_BASE}/songs/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(song)
                });
            } else {
                await fetch(`${API_BASE}/songs`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(song)
                });
            }
            form.reset();
            document.getElementById('song-id').value = '';
            loadSongs();
        } catch (err) {
            console.error('Hiba a dal mentésekor', err);
            alert('Hiba a dal mentésekor.');
        }
    });

    cancelBtn.addEventListener('click', () => {
        form.reset();
        document.getElementById('song-id').value = '';
    });
}

async function loadSongs() {
    try {
        const resp = await fetch(`${API_BASE}/songs`);
        if (!resp.ok) throw new Error('Hálózati hiba');
        const songs = await resp.json();
        renderSongTable(songs);
        loadSongsForAssign(songs); // assign + unassign selectekhez is
    } catch (err) {
        console.error('Hiba a dalok betöltésekor', err);
        alert('Nem sikerült betölteni a dalokat (lehet, hogy nem vagy bejelentkezve?).');
    }
}

function renderSongTable(songs) {
    const tbody = document.getElementById('song-table-body');
    tbody.innerHTML = '';

    songs.forEach(song => {
        const tr = document.createElement('tr');

        const artistNames = (song.artists || []).map(a => a.name).join(', ');

        tr.innerHTML = `
            <td>${song.id}</td>
            <td>${song.title ?? ''}</td>
            <td>${song.year ?? ''}</td>
            <td>${song.genre ?? ''}</td>
            <td>${artistNames}</td>
            <td>
                <button class="small" data-action="edit" data-id="${song.id}">Szerkesztés</button>
                <button class="small danger" data-action="delete" data-id="${song.id}">Törlés</button>
            </td>
        `;

        tr.querySelector('[data-action="edit"]').addEventListener('click', () => {
            fillSongForm(song);
        });

        tr.querySelector('[data-action="delete"]').addEventListener('click', async () => {
            if (confirm(`Biztosan törlöd a dalt: ${song.title}?`)) {
                await deleteSong(song.id);
            }
        });

        tbody.appendChild(tr);
    });
}

function fillSongForm(song) {
    document.getElementById('song-id').value = song.id;
    document.getElementById('song-title').value = song.title ?? '';
    document.getElementById('song-year').value = song.year ?? '';
    document.getElementById('song-genre').value = song.genre ?? '';
}

async function deleteSong(id) {
    try {
        const resp = await fetch(`${API_BASE}/songs/${id}`, { method: 'DELETE' });
        if (!resp.ok && resp.status !== 204) {
            throw new Error('Nem sikerült törölni');
        }
        loadSongs();
    } catch (err) {
        console.error('Hiba a dal törlésekor', err);
        alert('Nem sikerült törölni a dalt.');
    }
}

//DAL–ELŐADÓ HOZZÁRENDELÉS
function setupAssignForm() {
    const form = document.getElementById('assign-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const songId = document.getElementById('assign-song').value;
        const artistId = document.getElementById('assign-artist').value;

        if (!songId || !artistId) {
            alert('Válassz dalt és előadót!');
            return;
        }

        try {
            const resp = await fetch(`${API_BASE}/songs/${songId}/artists/${artistId}`, {
                method: 'POST'
            });
            if (!resp.ok) {
                throw new Error('Nem sikerült a hozzárendelés');
            }
            loadSongs(); // dalok listájának frissítése
            alert('Előadó sikeresen hozzárendelve a dalhoz.');
        } catch (err) {
            console.error('Hiba a hozzárendeléskor', err);
            alert('Nem sikerült a hozzárendelés.');
        }
    });
}

//DAL–ELŐADÓ ELTÁVOLÍTÁS
function setupUnassignForm() {
    const form = document.getElementById('unassign-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const songId = document.getElementById('unassign-song').value;
        const artistId = document.getElementById('unassign-artist').value;

        if (!songId || !artistId) {
            alert('Válassz dalt és előadót!');
            return;
        }

        try {
            const resp = await fetch(`${API_BASE}/songs/${songId}/artists/${artistId}`, {
                method: 'DELETE'
            });
            if (!resp.ok) {
                throw new Error('Nem sikerült az eltávolítás');
            }
            await loadSongs(); // lista frissítése
            alert('Előadó eltávolítva a dalról.');
        } catch (err) {
            console.error('Hiba az eltávolításkor', err);
            alert('Nem sikerült az előadó eltávolítása.');
        }
    });
}

//SELECT-EK TÖLTÉSE HOZZÁRENDELÉSHEZ / ELTÁVOLÍTÁSHOZ
function loadArtistsForAssign(artistsFromParam) {
    const selectAssign = document.getElementById('assign-artist');
    const selectUnassign = document.getElementById('unassign-artist');

    if (!selectAssign && !selectUnassign) return;

    const load = async () => {
        let artists = artistsFromParam;
        if (!artists) {
            const resp = await fetch(`${API_BASE}/artists`);
            artists = await resp.json();
        }

        if (selectAssign) {
            selectAssign.innerHTML = '';
        }
        if (selectUnassign) {
            selectUnassign.innerHTML = '';
        }

        artists.forEach(a => {
            if (selectAssign) {
                const opt = document.createElement('option');
                opt.value = a.id;
                opt.textContent = `${a.name} (${a.country ?? 'ismeretlen ország'})`;
                selectAssign.appendChild(opt);
            }
            if (selectUnassign) {
                const opt2 = document.createElement('option');
                opt2.value = a.id;
                opt2.textContent = `${a.name} (${a.country ?? 'ismeretlen ország'})`;
                selectUnassign.appendChild(opt2);
            }
        });
    };

    load().catch(err => console.error('Hiba az előadók betöltésekor az assign/unassign selecthez', err));
}

function loadSongsForAssign(songsFromParam) {
    const selectAssign = document.getElementById('assign-song');
    const selectUnassign = document.getElementById('unassign-song');

    if (!selectAssign && !selectUnassign) return;

    const load = async () => {
        let songs = songsFromParam;
        if (!songs) {
            const resp = await fetch(`${API_BASE}/songs`);
            songs = await resp.json();
        }

        if (selectAssign) {
            selectAssign.innerHTML = '';
        }
        if (selectUnassign) {
            selectUnassign.innerHTML = '';
        }

        songs.forEach(s => {
            if (selectAssign) {
                const opt = document.createElement('option');
                opt.value = s.id;
                opt.textContent = `${s.title} (${s.year ?? 'év ismeretlen'})`;
                selectAssign.appendChild(opt);
            }
            if (selectUnassign) {
                const opt2 = document.createElement('option');
                opt2.value = s.id;
                opt2.textContent = `${s.title} (${s.year ?? 'év ismeretlen'})`;
                selectUnassign.appendChild(opt2);
            }
        });
    };

    load().catch(err => console.error('Hiba a dalok betöltésekor az assign/unassign selecthez', err));
}
