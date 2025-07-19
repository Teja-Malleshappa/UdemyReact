const ConceptButton = ({ children, onSelect, isActive }) => {
  return <button onClick={onSelect} className={isActive ? "active" : ""}>{children}</button>;
};

export default ConceptButton;
