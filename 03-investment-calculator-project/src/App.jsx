import { useState } from "react";
import Header from "./components/Header";
import Results from "./components/Results";
import UserInvestmentInput from "./components/UserInvestmentInput";

function App() {
  const [userInputs, setUserInputs] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const handleChangeInput = (name, value) => {
    setUserInputs((prevState) => ({ ...prevState, [name]: parseInt(value) }));
  };

  return (
    <>
      <Header />
      <UserInvestmentInput
        userInputs={userInputs}
        onInputChange={handleChangeInput}
      />
      {userInputs.duration > 0 ? (
        <Results inputs={userInputs} />
      ) : (
        <p className="center">Please enter the valid duration(more than 0)</p>
      )}
    </>
  );
}

export default App;
