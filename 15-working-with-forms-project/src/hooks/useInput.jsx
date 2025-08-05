import { useState } from "react";

const useInput = (initialInputStates, initialInputErrors) => {
  const [inputStates, setInputStates] = useState(initialInputStates);
  const [isError, setIsError] = useState(initialInputErrors);

  const handleInputChange = (identifier, value) => {
    setInputStates((prevInputStates) => ({
      ...prevInputStates,
      [identifier]: value,
    }));
    setIsError((prevErrors) => ({ ...prevErrors, [identifier]: false }));
  };

  const handleInputBlur = (identifier) => {
    setIsError((prevErrors) => ({ ...prevErrors, [identifier]: true }));
  };

  return {
    inputStates,
    isError,
    handleInputBlur,
    handleInputChange,
    setInputStates,
  };
};
export default useInput;
