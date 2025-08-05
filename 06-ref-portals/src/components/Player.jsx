import { useRef, useState } from "react";

export default function Player() {
  const playerRef = useRef();
  const [entityName, setEntityName] = useState("unknown entity");

  const handleClick = () => {
    setEntityName(playerRef.current.value);
    playerRef.current.value = "";
  };

  return (
    <section id="player">
      <h2>Welcome {entityName}</h2>
      <p>
        <input type="text" ref={playerRef} />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
