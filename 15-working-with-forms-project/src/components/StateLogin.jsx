import { useState } from "react";
import UserInput from "./generic/UserInput";
import { hasMinLength, isEmail, isNotEmpty } from "../util/validation";
import useInput from "../hooks/useInput";

export default function Login() {
  const {
    inputStates,
    isError,
    handleInputBlur,
    handleInputChange,
    setInputStates,
  } = useInput(
    {
      email: "",
      password: "",
    },
    {
      email: false,
      password: false,
    }
  );

  const emailIsInValid =
    isError.email &&
    isNotEmpty(inputStates.email) &&
    !isEmail(inputStates.email);

  const passwordIsInvalid =
    isError.password &&
    isNotEmpty(inputStates.password) &&
    !hasMinLength(inputStates.password, 6);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(inputStates);
    setInputStates({ email: "", password: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <UserInput
          label="Email"
          id="email"
          type="email"
          name="email"
          value={inputStates.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          onBlur={() => handleInputBlur("email")}
          errorMessage={emailIsInValid && "Please enter valid email"}
        />

        <UserInput
          label="Password"
          id="password"
          type="password"
          name="password"
          value={inputStates.password}
          onChange={(e) => handleInputChange("password", e.target.value)}
          onBlur={() => handleInputBlur("password")}
          errorMessage={
            passwordIsInvalid && "Plase enter password more than 6 char"
          }
        />
      </div>

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
