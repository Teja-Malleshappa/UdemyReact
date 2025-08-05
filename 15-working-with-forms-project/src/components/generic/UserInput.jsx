const UserInput = ({label, id, errorMessage,  ...props}) => {
  return (
    <div className="control no-margin">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        {...props}
      />
      {errorMessage && (
        <p className="control-error">{errorMessage}</p>
      )}
    </div>
  );
};

export default UserInput;
