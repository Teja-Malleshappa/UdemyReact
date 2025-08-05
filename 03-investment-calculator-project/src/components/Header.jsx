import Logo from "../assets/investment-calculator-logo.png";

const Header = () => {
  return (
    <header id="header">
      {/* when ever the image in src/asset folder then use it as dynmaic import instead of direct path */}
      <img src={Logo} alt="Investment calculator Logo" />
      <h1>Invensment Calculator</h1>
    </header>
  );
};

export default Header;
