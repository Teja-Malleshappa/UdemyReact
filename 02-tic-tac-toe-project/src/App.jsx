import { useState } from "react";
import GameBoard from "./components/GameBoard";
import PlayerInfo from "./components/PlayerInfo";
import Logs from "./components/Logs";
import { WINNING_COMBINATIONS } from "./components/winning-combinations";
import GameOver from "./components/GameOver";

const INITIAL_GAMEBOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const PLAYERS = {
  X: "Player 01",
  O: "Player 02",
};

const getActivePlayer = (turns) => {
  let activePlayer = "X";

  if (turns.length > 0 && turns[0].player === "X") {
    activePlayer = "O";
  }

  return activePlayer;
};

const getGameBoard = (turns) => {
  const gameBoard = [...INITIAL_GAMEBOARD.map(array => [...array])];

  for (const turn of turns) {
    const {
      square: { row, col },
      player,
    } = turn;
    gameBoard[row][col] = player;
  }
  return gameBoard;
};

const getWinner = (gameBoard, players) => {
  let winner;

  for (const combination of WINNING_COMBINATIONS) {
    const firstSquarePlayer =
      gameBoard[combination[0].row][combination[0].column];
    const secondSquarePlayer =
      gameBoard[combination[1].row][combination[1].column];
    const thirdSquarePlayer =
      gameBoard[combination[2].row][combination[2].column];
    if (
      firstSquarePlayer &&
      firstSquarePlayer === secondSquarePlayer &&
      secondSquarePlayer === thirdSquarePlayer
    ) {
      winner = players[firstSquarePlayer];
    }
  }

  return winner;
};

const App = () => {
  const [turns, setTurns] = useState([]);
  const [players, setPlayer] = useState(PLAYERS);

  const activePlayer = getActivePlayer(turns);
  const gameBoard = getGameBoard(turns);
  const winner = getWinner(gameBoard, players);
  const hasDraw = turns.length === 9 && !winner;

  const handleSquareClick = (rowIndex, colIndex) => {
    setTurns((prevTurns) => {
      let currentPlayer = getActivePlayer(prevTurns);

      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurns,
      ];
      return updatedTurns;
    });
  };

  const handleReset = () => {
    setTurns([]);
  };

  const handleChangePlayerName = (playerSymbol, playerName) => {
    setPlayer((prev) => {
      return {
        ...prev,
        [playerSymbol]: playerName,
      };
    });
  };

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <PlayerInfo
            playerName={PLAYERS.X}
            playerSymbol="X"
            activePlayer={activePlayer === "X"}
            playerNameChange={handleChangePlayerName}
          />
          <PlayerInfo
            playerName={PLAYERS.O}
            playerSymbol="O"
            activePlayer={activePlayer === "O"}
            playerNameChange={handleChangePlayerName}
          />
        </ol>
        {(winner || hasDraw) && (
          <GameOver winner={winner} onRestart={handleReset} />
        )}
        <GameBoard
          gameBoard={gameBoard}
          handleTurnsChange={handleSquareClick}
        />
      </div>
      <Logs turns={turns} />
    </main>
  );
};

export default App;
