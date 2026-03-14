import React from 'react';
import '../assets/css/style.css';
import heroImage from '../assets/img/welcome.jpg'; // ← adapte le nom selon ton image

function Home() {
  return (
    <div className="home-container">
      <h1>Bienvenue dans l'application !</h1>
      <img src={heroImage} alt="Welcome" className="home-image" />
      <p>
        Cette application vous permet de gérer vos relations avec vos clients de manière simple et efficace.
      </p>
    </div>
  );
}

export default Home;