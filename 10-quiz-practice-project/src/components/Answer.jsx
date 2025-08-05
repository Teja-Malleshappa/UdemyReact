import { useRef } from "react";

const Answer = ({
  handleSelectAnswer,
  answers,
  answerStateClass,
  answerSelected,
}) => {
  const shuffledAnswers = useRef();

  if (!shuffledAnswers.current) {
    shuffledAnswers.current = [...answers];
    shuffledAnswers.current.sort(() => Math.random() - 0.5);
  }

  return (
    <ul id="answers">
      {shuffledAnswers.current?.map((answer, index) => {
        const isSelected = answerSelected === answer;
        let cssClass = "";

        if (answerStateClass === "answered" && isSelected) {
          cssClass = "selected";
        }

        if (
          (answerStateClass === "correct" || answerStateClass === "wrong") &&
          isSelected
        ) {
          cssClass = answerStateClass;
        }
        return (
          <li key={index} className="answer">
            <button
              onClick={() => handleSelectAnswer(answer)}
              className={cssClass}
              disabled={answerStateClass !== ""}
            >
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default Answer;
