const Button = ({ children, textOnly, btnClass, ...props }) => {
  const filledButton =
    "bg-[#ffc404] border-2 border-solid border-[#ffc404] text-[#1f1a09] py-2 px-6 rounded-sm hover:bg-[#ffab04] hover:border-[#ffab04] hover:text-[#1f1a09] active:bg-[#ffab04] active:active:border-[#ffab04] active:text-[#1f1a09]";
  const textButton =
    "bg-transparent border-none text-[#ffc404] hover:text-[#ffab04] active:text-[#ffab04] text-2xl px-2";
  const buttonClass = textOnly ? textButton : filledButton;

  return (
    <button className={`cursor-pointer ${buttonClass} ${btnClass}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
