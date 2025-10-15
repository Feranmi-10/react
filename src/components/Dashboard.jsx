import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = ({ token, setCurrentTrack }) => {
  const [newReleases, setNewReleases] = useState([]);
  const [featuredPlaylists, setFeaturedPlaylists] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch new releases
        const newReleasesResponse = await axios.get(
          'https://api.spotify.com/v1/browse/new-releases?limit=10',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setNewReleases(newReleasesResponse.data.albums.items);

        // Fetch featured playlists
        const featuredResponse = await axios.get(
          'https://api.spotify.com/v1/browse/featured-playlists?limit=10',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setFeaturedPlaylists(featuredResponse.data.playlists.items);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    if (token) {
      fetchData();
    }
  }, [token]);

  const playTrack = (track) => {
    setCurrentTrack(track);
  };

  return (
    <div className="dashboard">
      <div className="section">
        <h2>New Releases</h2>
        <div className="grid">
          {newReleases.map((album) => (
            <div key={album.id} className="card" onClick={() => playTrack(album)}>
              <img src={album.images[0]?.url} alt={album.name} />
              <div className="card-content">
                <h3>{album.name}</h3>
                <p>{album.artists[0]?.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Featured Playlists</h2>
        <div className="grid">
          {featuredPlaylists.map((playlist) => (
            <div key={playlist.id} className="card">
              <img src={playlist.images[0]?.url} alt={playlist.name} />
              <div className="card-content">
                <h3>{playlist.name}</h3>
                <p>{playlist.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;