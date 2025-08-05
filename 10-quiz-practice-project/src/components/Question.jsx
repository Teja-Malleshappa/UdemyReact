import QuizTimer from "./QuizTimer";
import QUESTIONS_BANK from "../questions";
import Answer from "./Answer";
import { useState } from "react";

const Question = ({ activeIndex, onSkipAnswer, onSelectAnswer }) => {
  const [answerState, setAnswerState] = useState({
    selectedAnswer: "",
    isCorrect: null,
  });

  const handleSlectedAnswer = (answer) => {
    setAnswerState({
      selectedAnswer: answer,
      isCorrect: null,
    });

    setTimeout(() => {
      setAnswerState({
        selectedAnswer: answer,
        isCorrect:
          answer ===
          QUESTIONS_BANK?.[activeIndex]?.answers?.[0],
      });
      setTimeout(() => {
        onSelectAnswer(answer);
      }, 2000);
    }, 1000);
  };

  let answerStateClass = "";

  if (answerState.selectedAnswer && answerState.isCorrect !== null) {
    answerStateClass = answerState.isCorrect ? "correct" : "wrong";
  } else if (answerState.selectedAnswer) {
    answerStateClass = "answered";
  }

  return (
    <div id="question">
      <QuizTimer key={activeIndex} maxTimer={10000} onTimeout={onSkipAnswer} />
      <h2>{QUESTIONS_BANK?.[activeIndex].text}</h2>
      <Answer
      answers={QUESTIONS_BANK?.[activeIndex]?.answers}
        handleSelectAnswer={handleSlectedAnswer}
        answerStateClass={answerStateClass}
        answerSelected = {answerState.selectedAnswer}
      />
    </div>
  );
};

export default Question;
