import React, { useState, useEffect } from "react";
import Card from "./Card.jsx";
import cardsData from "../data/cardsData.js";
import { Howl } from "howler";

const MAX_MOVES = 20;

const playMatchSound = () => {
  new Howl({ src: ["/sounds/match.wav"], volume: 0.7 }).play();
};

function GameBoard() {

  const [cards, setCards] = useState([]);
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  // timer states
  const [timer, setTimer] = useState(50);
  const [gamePaused, setGamePaused] = useState(false); 

  // timer effect
  useEffect(() => {
    if (gamePaused || won) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          alert("⏳ Time is up! Try again!");
          shuffleCards();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gamePaused, won]);

  // Game reset
  const shuffleCards = () => {
    const shuffled = [...cardsData, ...cardsData]
      .sort(() => Math.random() - 0.5)
      .map(c => ({ ...c, uniqueId: Math.random() }));

    setCards(shuffled);  
    setFirstChoice(null);
    setSecondChoice(null);
    setMoves(0);
    setWon(false);
    setTimer(50);   // set time 
  };

  // Click card
  const handleChoice = (card) => {
    if (disabled) return;
    if (!firstChoice) setFirstChoice(card);
    else if (card.uniqueId !== firstChoice.uniqueId) {
      setSecondChoice(card);
      setDisabled(true);
    }
  };

  // Reset turn
  const resetTurn = () => {
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);

    setMoves(prev => {
      const next = prev + 1;
      if (next >= MAX_MOVES) {
        alert("Out of moves! Try again!!!");
        shuffleCards();
        return 0;
      }
      return next;
    });
  };

  // Match cards
  useEffect(() => {
    if (firstChoice && secondChoice) {
      if (firstChoice.img === secondChoice.img) {

        playMatchSound();  // match sound

        setCards(prev =>
          prev.map(c =>
            c.img === firstChoice.img ? { ...c, matched: true } : c
          )
        );

        resetTurn();
      } else {
        setTimeout(resetTurn, 700);
      }
    }
  }, [firstChoice, secondChoice]);

  // Win effect
  useEffect(() => {
    if (cards.length && cards.every(c => c.matched)) {

      setWon(true);

      new Howl({
        src: ["/sounds/win.wav"],
        volume: 1.0
      }).play();
    }
  }, [cards]);

  useEffect(shuffleCards, []);

  return (
    <div className="game-board">
      <h2>Memory Game</h2>
      <button onClick={shuffleCards}>Start New Game</button>
      <p>Moves: {moves}</p>

      {/*  Timer Icon */}
      <p className="timer">
        <img 
          src="/icons/clock.png"      
          alt="timer icon" 
          style={{ width: "24px", height: "24px", marginRight: "8px", verticalAlign: "middle" }}
        />
        {timer}s
      </p>

      {won && <p className="won">🎉 You Won! 🏆</p>}

      <div className="card-grid">
        {cards.map(card => (
          <Card
            key={card.uniqueId}
            card={card}
            handleChoice={handleChoice}
            flipped={
              card === firstChoice || card === secondChoice || card.matched
            }
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}

export default GameBoard;
