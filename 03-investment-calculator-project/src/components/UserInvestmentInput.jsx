import { useState } from "react";

const UserInvestmentInput = ({ userInputs, onInputChange }) => {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Initial Investment</label>
          <input
            type="number"
            value={userInputs.initialInvestment}
            onChange={(e) => onInputChange("initialInvestment", e.target.value)}
          />
        </p>
        <p>
          <label>Annual Investment</label>
          <input
            type="number"
            value={userInputs.annualInvestment}
            onChange={(e) => onInputChange("annualInvestment", e.target.value)}
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>Expected Return</label>
          <input
            type="number"
            value={userInputs.expectedReturn}
            onChange={(e) => onInputChange("expectedReturn", e.target.value)}
          />
        </p>
        <p>
          <label>Duration</label>
          <input
            type="number"
            value={userInputs.duration}
            onChange={(e) => onInputChange("duration", e.target.value)}
          />
        </p>
      </div>
    </section>
  );
};

export default UserInvestmentInput;
