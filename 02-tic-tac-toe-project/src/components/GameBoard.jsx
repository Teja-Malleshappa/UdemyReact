import { useState } from "react";

const GameBoard = ({ gameBoard, handleTurnsChange }) => {
  //   const [gameBoard, setGameBoard] = useState(initialGameBoard);

  //   const handleButtonClick = (rowIndex, colIndex) => {
  //     setGameBoard((prevGameboard) => {
  //       const updatedGameboard = [
  //         ...prevGameboard.map((innerArray) => [...innerArray]),
  //       ];
  //       updatedGameboard[rowIndex][colIndex] = activePlayer;
  //       return updatedGameboard;
  //     });
  //     onChangeActivePlayer();
  //   };

  // wrong approach
  // const handleButtonClick = (rowIndex, colIndex) => {
  //     const updatedGameboard = [...gameBoard.map(innerArray => [...innerArray])]
  //     updatedGameboard[rowIndex][colIndex] = playerSymbol
  //     setGameBoard(updatedGameboard)
  //     setPlayerSymbol(prev => prev === "X" ? "O" : "X")
  // }

  return (
    <ol id="game-board">
      {gameBoard?.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row?.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button
                  onClick={() => handleTurnsChange(rowIndex, colIndex)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
};

export default GameBoard;
