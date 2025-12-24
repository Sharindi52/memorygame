import React from "react";
import { Howl } from "howler";

function Card({ card, handleChoice, flipped, disabled, muted = false }) {

  // CLICK SOUND 
  const playClickSound = () => {
    if (!muted) {
      const sound = new Howl({
        src: ['/sounds/click.wav'], // ← public/sounds folder
        volume: 0.6
      });
      sound.play();
    }
  };

  const handleClick = () => {
    if (!disabled && !flipped) {
      playClickSound();     // 🔊 sound play
      handleChoice(card);
    }
  };

  return (
    <div className="card" onClick={handleClick}>

      {/* FLIP WORK */}
      <div className={`card-inner ${flipped ? "flipped" : ""}`}>

        {/* Inside side - photo */}
        <div className="front">
          <img
            src={card.img}
            alt="card"
            style={{ width: "120px", height: "120px", objectFit: "contain" }}
          />
        </div>

        {/* front side icon */}
        <div className="back">
          <img
            src="https://cdn4.iconfinder.com/data/icons/christmas-day-filled-outline/128/christmas-gingerbread-cookie-512.png"
            alt="question mark"
            style={{ width: "100px", height: "100px", objectFit: "contain" }}
          />
        </div>

      </div>
     
    </div>
  );
}

export default Card;
