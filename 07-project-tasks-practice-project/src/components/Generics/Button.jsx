const Button = ({ children, ...props }) => {
  return (
    <button {...props} className="px-4 py-2 text-sm md:text-base rounded bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-50">
      {children}
    </button>
  );
};

export default Button;
