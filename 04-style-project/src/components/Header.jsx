import logo from "../assets/logo.png";
// import "./Header.css";
import classes from "./Header.module.css";
import { styled } from "styled-components";

const style = {
  color: "blue",
  // "background-color": "red"
  backgroundColor: "red",
};

const HeaderStyle = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 2rem;
  margin-bottom: 2rem;
`;

const ImageStyle = styled.img`
  object-fit: contain;
  margin-bottom: 2rem;
  width: 11rem;
  height: 11rem;
`;

const TitleStyle = styled.h1`
font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: 0.4em;
  text-align: center;
  text-transform: uppercase;
  color: #9a3412;
  font-family: 'Pacifico', cursive;
  margin: 0;
`

export default function Header() {
  return (
    <HeaderStyle>
      <ImageStyle src={logo} alt="A canvas" />
      <TitleStyle>ReactArt</TitleStyle>
      {/* style will take object as value where we pass css as key value props style={style}  or style={{color:"blue"}} */}
      <p className={classes.paragraph}>
        A community of artists and art-lovers.
      </p>
      {/* using this Module css we can achive the Scope of css style to specific element */}
      {/* this paragraph class name will be changed to some extra name like  class="_paragraph_lryxx_1" in the html built*/}
    </HeaderStyle>
  );
}
