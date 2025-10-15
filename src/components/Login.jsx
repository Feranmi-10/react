import React from "react";
import "./Login.css";

const Login = () => {
  const CLIENT_ID = "dd84e4397e824112a358d1ad9bca30e6";
  const REDIRECT_URI = "http://127.0.0.1:3000";
  const AUTH_ENDPOINT = "https://accounts.spotify.com/authorize";
  const RESPONSE_TYPE = "code";
  const SCOPE =
    "streaming user-read-email user-read-private user-library-read user-read-playback-state user-modify-playback-state";

  const loginUrl = `${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=${RESPONSE_TYPE}&scope=${SCOPE}`;

  return (
    <div className="login-container">
      <div className="login-content">
        <h1>Welcome to MusicStream</h1>
        <p>Stream millions of songs with Spotify</p>
        <a href={loginUrl} className="login-button">
          Login with Spotify
        </a>
      </div>
    </div>
  );
};

export default Login;
