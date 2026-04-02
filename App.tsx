import React, { useState, useRef } from "react";
import "./App.css";

type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: string;
  favorite: boolean;
  playCount: number;
  cover: string;
  src: string;
};

type Playlist = {
  name: string;
  createdDate: string;
  songCount: number;
  songs: Song[];
};

const initialSongs: Song[] = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "Pop",
    duration: "3:20",
    favorite: false,
    playCount: 0,
    cover: "/covers/blinding.jpg",
    src: "/songs/song1.mp3",
  },
  {
    id: 2,
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "Divide",
    genre: "Pop",
    duration: "4:10",
    favorite: false,
    playCount: 0,
    cover: "/covers/shape.jpg",
    src: "/songs/song2.mp3",
  },
  {
    id: 3,
    title: "Believer",
    artist: "Imagine Dragons",
    album: "Evolve",
    genre: "Rock",
    duration: "3:24",
    favorite: false,
    playCount: 0,
    cover: "/covers/believer.jpg",
    src: "/songs/song3.mp3",
  },
  {
    id: 4,
  title: "Humble",
  artist: "Kendrick Lamar",
  album: "DAMN.",
  genre: "Hip-Hop",
  duration: "2:57",
  favorite: false,
  playCount: 0,
  cover: "/covers/humble.jpg",
  src: "/songs/song4.mp3"
},
{
  id: 5,
  title: "Levitating",
  artist: "Dua Lipa",
  album: "Future Nostalgia",
  genre: "Pop",
  duration: "3:23",
  favorite: false,
  playCount: 0,
  cover: "/covers/levitating.jpg",
  src: "/songs/song5.mp3"
},
{
  id: 6,
  title: "Stay",
  artist: "The Kid LAROI",
  album: "Stay",
  genre: "Pop",
  duration: "2:21",
  favorite: false,
  playCount: 0,
  cover: "/covers/stay.jpg",
  src: "/songs/song6.mp3"
},
{
  id: 7,
  title: "Faded",
  artist: "Alan Walker",
  album: "Different World",
  genre: "Pop",
  duration: "3:32",
  favorite: false,
  playCount: 0,
  cover: "/covers/faded.jpg",
  src: "/songs/song7.mp3"
},
{
  id: 8,
  title: "Thunder",
  artist: "Imagine Dragons",
  album: "Evolve",
  genre: "Rock",
  duration: "3:07",
  favorite: false,
  playCount: 0,
  cover: "/covers/thunder.jpg",
  src: "/songs/song8.mp3"
},
{
  id: 9,
  title: "Senorita",
  artist: "Shawn Mendes",
  album: "Romance",
  genre: "Pop",
  duration: "3:11",
  favorite: false,
  playCount: 0,
  cover: "/covers/senorita.jpg",
  src: "/songs/song9.mp3"
},
{
  id: 10,
  title: "Closer",
  artist: "The Chainsmokers",
  album: "Collage",
  genre: "Pop",
  duration: "4:05",
  favorite: false,
  playCount: 0,
  cover: "/covers/closer.jpg",
  src: "/songs/song10.mp3"
},
{
  id: 11,
  title: "Still With You",
  artist: "Jungkook",
  album: "Single",
  genre: "Pop",
  duration: "3:50",
  favorite: false,
  playCount: 0,
  cover: "/covers/still.jpg",
  src: "/songs/song12.mp3"
},
{
  id: 12,
  title: "Perfect",
  artist: "Ed Sheeran",
  album: "Divide",
  genre: "Pop",
  duration: "4:23",
  favorite: false,
  playCount: 0,
  cover: "/covers/perfect.jpg",
  src: "/songs/song11.mp3"
},
];

const App: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [songs, setSongs] = useState<Song[]>(initialSongs);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>(initialSongs);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [search, setSearch] = useState("");
  const [recentlyPlayed, setRecentlyPlayed] = useState<Song[]>([]);

  // 🎯 PLAY SONG
  const playSong = (song: Song) => {
    setCurrentSong(song);

    if (audioRef.current) {
      audioRef.current.src = song.src;
      audioRef.current.play();
    }

    // Recently Played (max 5)
    setRecentlyPlayed(prev => {
      const updated = [song, ...prev.filter(s => s.id !== song.id)];
      return updated.slice(0, 5);
    });
  };

  // 🎯 FILTERS
  const filterByGenre = (genre: string) => {
    if (genre === "All") return setFilteredSongs(songs);
    setFilteredSongs(songs.filter(s => s.genre === genre));
  };

  const filterByArtist = (artist: string) => {
    if (artist === "All") return setFilteredSongs(songs);
    setFilteredSongs(songs.filter(s => s.artist === artist));
  };

  // 🎯 SEARCH
  const handleSearch = (value: string) => {
    setSearch(value);
    const filtered = songs.filter(
      s =>
        s.title.toLowerCase().includes(value.toLowerCase()) ||
        s.artist.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredSongs(filtered);
  };

  // 🎯 SORT
  const sortBy = (key: keyof Song) => {
    const sorted = [...filteredSongs].sort((a, b) =>
      a[key] > b[key] ? 1 : -1
    );
    setFilteredSongs(sorted);
  };

  return (
    <div className="layout">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Recently Played</h2>
        <ul>
          {recentlyPlayed.map((song, i) => (
            <li key={i}>{song.title}</li>
          ))}
        </ul>
      </div>

      {/* Main */}
      <div className="main">
        <h1>🎵 Music Player</h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search songs..."
          value={search}
          onChange={e => handleSearch(e.target.value)}
        />

        {/* Filters */}
        <div className="controls">
          <select onChange={e => filterByGenre(e.target.value)}>
            <option>All</option>
            <option>Pop</option>
            <option>Rock</option>
          </select>

          <select onChange={e => filterByArtist(e.target.value)}>
            <option>All</option>
            <option>The Weeknd</option>
            <option>Ed Sheeran</option>
            <option>Imagine Dragons</option>
          </select>

          <button onClick={() => sortBy("title")}>Sort Title</button>
          <button onClick={() => sortBy("playCount")}>Sort Plays</button>
        </div>

        {/* Songs Grid */}
        <div className="grid">
          {filteredSongs.map(song => (
            <div key={song.id} className="card">
              <img src={song.cover} className="cover-img" />
              <h2>{song.title}</h2>
              <p>{song.artist}</p>
              <p>{song.duration}</p>

              <button onClick={() => playSong(song)}>
                ▶ Play
              </button>
              <button
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.pause();
                  audioRef.current.currentTime = 0;
                }
              }}
            >
              ⏸ Stop
            </button>
            </div>
          ))}
        </div>

        {/* Now Playing */}
        {currentSong && (
          <div className="now">
            Now Playing: {currentSong.title} - {currentSong.artist}

            
          </div>
        )}

        {/* Audio */}
        <audio ref={audioRef} />
      </div>
    </div>
  );
};

export default App;