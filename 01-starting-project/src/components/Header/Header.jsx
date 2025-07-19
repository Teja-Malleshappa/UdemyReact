import "./Header.css"
import HeaderImage from "../../assets/react-core-concepts.png"

const Header = () => {
  const description = ["Fundamental", "Crucial", "Core"]

  const getRandomIndexNumber = (num) => {
    return Math.round(Math.random() * num)
  }

  return (
    <header>
      <img src={HeaderImage} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {description[getRandomIndexNumber(description.length - 1)]} React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>
  );
};

export default Header;
