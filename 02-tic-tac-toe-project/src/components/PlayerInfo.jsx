import { useState } from "react";

const PlayerInfo = ({
  playerName,
  playerSymbol,
  activePlayer,
  playerNameChange,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [playerValue, setPlayerValue] = useState(playerName);

  const handleButtonClick = () => {
    setIsEditing((prev) => !prev);
    if (isEditing) {
        console.log(playerSymbol, playerValue)
      playerNameChange(playerSymbol, playerValue);
    }
  };

  let defaultPlayerName = <span className="player-name">{playerValue}</span>;

  if (isEditing) {
    defaultPlayerName = (
      <input
        type="text"
        value={playerValue}
        onChange={(e) => setPlayerValue(e.target.value)}
      />
    );
  }

  return (
    <li className={activePlayer ? "active" : undefined}>
      <span id="players" className="player">
        {defaultPlayerName}
        <span className="player-symbol">{playerSymbol}</span>
        <button onClick={handleButtonClick}>
          {isEditing ? "Save" : "Edit"}
        </button>
      </span>
    </li>
  );
};

export default PlayerInfo;
