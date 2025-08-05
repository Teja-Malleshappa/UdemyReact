const Logs = ({ turns }) => {
  return (
    <ol id="log">
      {turns?.map(({ square: { row, col }, player }, index) => (
        <li key={`${row}${col}`}>
         {player} selected {row},{col}
        </li>
      ))}
    </ol>
  );
};

export default Logs;
