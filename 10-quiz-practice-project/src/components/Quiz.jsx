import { useState } from "react";
import QUESTIONS_BANK from "../questions";
import QuizResults from "./QuizResults";
import { useCallback } from "react";
import Question from "./Question";

const Quiz = () => {
  const [userAnswer, setUserAnswer] = useState([]);

  const activeIndex = userAnswer.length;
  const quizComplete = activeIndex === QUESTIONS_BANK.length;

  const handleAnswerClick = useCallback((answer) => {
    setUserAnswer((prevState) => {
      return [...prevState, answer];
    });
  }, []);

  const handleSkipAnswer = useCallback(() => {
    handleAnswerClick(null);
  }, [handleAnswerClick]);

  if (quizComplete) {
    return <QuizResults userAnswer={userAnswer}/>;
  }

  return (
    <div id="quiz">
      <Question
        key={activeIndex}
        activeIndex={activeIndex}
        onSkipAnswer={handleSkipAnswer}
        onSelectAnswer={handleAnswerClick}
      />
    </div>
  );
};

export default Quiz;
