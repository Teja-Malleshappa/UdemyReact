import React from "react";
import classes from "./Header.module.css";
import { styled } from "styled-components";

const ControlDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;

  & label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color:  :  ${({ isEmailValid }) => (isEmailValid ? "#f87171" :  "#6b7280")};
  }

  & input {
    width: 90%;
    padding: 0.75rem 1rem;
    line-height: 1.5;
    background-color: #d1d5db;
    color: #374151;
    border: 1px solid transparent;
    border-radius: 0.25rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  }

  &:hover{
  color:"#f87171"
  }
`;

const InputsControls = ({
  handleInputChange,
  emailNotValid,
  passwordNotValid,
}) => {
  return (
    <ControlDiv isEmailValid={emailNotValid} isPasswardValid={passwordNotValid}>
      <p>
        <label className={classes.paragraph}>Email</label>
        <input
          type="email"
          //   className={emailNotValid ? "invalid" : undefined}
          onChange={(event) => handleInputChange("email", event.target.value)}
        />
      </p>
      <p>
        <label
          className={`"some-class" ${false ? classes.paragraph : undefined} `}
        >
          Password
        </label>
        <input
          type="password"
          //   className={passwordNotValid ? "invalid" : undefined}
          onChange={(event) =>
            handleInputChange("password", event.target.value)
          }
        />
      </p>
    </ControlDiv>
  );
};

export default InputsControls;
