const Input = ({ label, id, ...props }) => {
  return (
    <div className="flex flex-col my-1.5">
      <label htmlFor={id} className="font-bold mb-1">
        {label}
      </label>
      <input
        {...props}
        id={id}
        name={id}
        required
        className="w-full max-w-80 p-2 rounded-sm border border-solid border-[#ccc] bg-white"
      />
    </div>
  );
};

export default Input;
