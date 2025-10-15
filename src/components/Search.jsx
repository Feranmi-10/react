import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Search.css';

const Search = ({ token, setCurrentTrack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchType, setSearchType] = useState('track');

  useEffect(() => {
    if (!searchTerm) {
      setSearchResults([]);
      return;
    }

    const searchDelay = setTimeout(async () => {
      try {
        const response = await axios.get(
          `https://api.spotify.com/v1/search?q=${encodeURIComponent(searchTerm)}&type=${searchType}&limit=20`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (searchType === 'track') {
          setSearchResults(response.data.tracks.items);
        } else if (searchType === 'album') {
          setSearchResults(response.data.albums.items);
        } else if (searchType === 'artist') {
          setSearchResults(response.data.artists.items);
        }
      } catch (error) {
        console.error('Search error:', error);
      }
    }, 500);

    return () => clearTimeout(searchDelay);
  }, [searchTerm, searchType, token]);

  const playTrack = (track) => {
    setCurrentTrack(track);
  };

  return (
    <div className="search">
      <div className="search-header">
        <input
          type="text"
          placeholder="Search for songs, albums, or artists..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="search-type"
        >
          <option value="track">Tracks</option>
          <option value="album">Albums</option>
          <option value="artist">Artists</option>
        </select>
      </div>

      <div className="search-results">
        {searchResults.map((item) => (
          <div
            key={item.id}
            className="search-item"
            onClick={() => searchType === 'track' && playTrack(item)}
          >
            <img
              src={item.images?.[0]?.url || item.album?.images?.[0]?.url}
              alt={item.name}
            />
            <div className="item-info">
              <h3>{item.name}</h3>
              <p>
                {item.artists?.map(artist => artist.name).join(', ')}
                {item.album && ` • ${item.album.name}`}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;