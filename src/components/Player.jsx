import React from 'react';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import './Player.css';

const Player = ({ currentTrack, token }) => {
  if (!currentTrack) {
    return null;
  }

  // For demo purposes, we'll use a placeholder audio source
  // In a real app, you'd use the Spotify Web Playback SDK
  const audioUrl = currentTrack.preview_url || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  return (
    <div className="player">
      <div className="track-info">
        <img src={currentTrack.album?.images[2]?.url} alt={currentTrack.name} />
        <div className="track-details">
          <h4>{currentTrack.name}</h4>
          <p>{currentTrack.artists?.[0]?.name}</p>
        </div>
      </div>
      
      <AudioPlayer
        autoPlay
        src={audioUrl}
        onPlay={e => console.log("onPlay")}
        className="audio-player"
      />
      
      <div className="player-controls">
        {/* Additional controls can be added here */}
      </div>
    </div>
  );
};

export default Player;