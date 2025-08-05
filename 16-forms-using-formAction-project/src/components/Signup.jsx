import { useActionState } from "react";

const handleFormAction = (prevState, formData) => {
  const data = Object.fromEntries(formData.entries());
  data.acquisition = formData.getAll("acquisition");

  const {
    email,
    ["confirm-password"]: confirmPassword,
    ["first-name"]: firstName,
    acquisition,
    ["last-name"]: lastName,
    password,
    role,
    terms,
  } = data ?? {};

  let errors = [];

  if (!email.includes("@")) {
    errors.push("Enter a valid email");
  }

  if (password.trim().length < 6) {
    errors.push("Enter password of char 6 or more");
  }

  if (password.trim() !== confirmPassword.trim()) {
    errors.push("Confirm password should be same as password");
  }

  if (
    role.trim() === "" ||
    email.trim() === "" ||
    password.trim() === "" ||
    confirmPassword.trim() === "" ||
    firstName.trim() === "" ||
    lastName.trim() === "" ||
    acquisition?.length === 0 ||
    terms === "off"
  ) {
    errors.push("Enter all the inputs");
  }

  if (errors.length > 0) {
    return { errors, data };
  }

  console.log("Submited!", data);

  return { errors: null };
};

export default function Signup() {
  const [formState, formAction] = useActionState(handleFormAction, {
    errors: null,
  });

  const {
    email,
    password,
    ["confirm-password"]: confirmPassword,
    ["first-name"]: firstName,
    ["last-name"]: lastName,
    role,
    acquisition,
    terms,
  } = formState.data ?? {};
  // console.log(formState);

  return (
    <form action={formAction}>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" defaultValue={email} />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            defaultValue={password}
          />
        </div>

        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
            defaultValue={confirmPassword}
          />
        </div>
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">First Name</label>
          <input
            type="text"
            id="first-name"
            name="first-name"
            defaultValue={firstName}
          />
        </div>

        <div className="control">
          <label htmlFor="last-name">Last Name</label>
          <input
            type="text"
            id="last-name"
            name="last-name"
            defaultValue={lastName}
          />
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">What best describes your role?</label>
        <select id="role" name="role" defaultValue={role}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
            defaultChecked={acquisition?.includes("google")}
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
            defaultChecked={acquisition?.includes("friend")}
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="other"
            name="acquisition"
            value="other"
            defaultChecked={acquisition?.includes("other")}
          />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input type="checkbox" id="terms-and-conditions" name="terms" defaultChecked={terms}/>I
          agree to the terms and conditions
        </label>
      </div>

      <ul className="errors">
        {formState.errors &&
          formState.errors?.map((error) => (
            <li key={error} className="error">
              {error}
            </li>
          ))}
      </ul>

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button className="button">Sign up</button>
      </p>
    </form>
  );
}
