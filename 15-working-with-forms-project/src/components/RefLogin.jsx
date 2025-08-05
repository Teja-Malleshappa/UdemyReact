import { useState } from "react";
import { useRef } from "react";

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();

  const [isEmailInvalid, setIsEmailInvalid] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    if (!email.includes("@")) {
      setIsEmailInvalid(true);
        console.log(isEmailInvalid)
      return;
    }
    setIsEmailInvalid(false)
    console.log({ email, password });
    // need to reset the DOM - not recommanded
    emailRef.current.value = "";
    passwordRef.current.value = "";
  };

  console.log(isEmailInvalid)
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={emailRef} />
          {isEmailInvalid && <p className="control-error">Please eneter valid email</p>}
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            ref={passwordRef}
          />
        </div>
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
