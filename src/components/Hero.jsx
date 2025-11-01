import React from 'react';
import '../App.css';

function HeroSection() {
    return (
        <div className="hero container text-center my-5
        d-flex flex-column justify-content-center align-items-center text-white z-2 position-relative">
            <h1>Benvenuto in MeteoApp</h1>
            <p>La tua app per le previsioni meteo!</p>
        </div>
    );
}
export default HeroSection;