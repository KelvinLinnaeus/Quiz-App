import { IoCheckmarkDoneCircleOutline } from "react-icons/io5";
import { IoIosCloseCircleOutline } from "react-icons/io";
import Link from "next/link";
import { useState } from "react";
import RevealAnswers from "./RevealAnswers";

const QuizCongratulationsCard = ({
  score,
  totalQuestions,
  handleTryAgain,
  allowRetakeQuiz,
  questions,
  revealAnswersAfterQuiz,
  userAnswers,
  clearState,
}: {
  questions: {
    question: string;
    options: string[];
    answer: string;
  }[];
  score: number;
  totalQuestions: number;
  handleTryAgain: () => void;
  clearState: () => void;
  allowRetakeQuiz: "Yes" | "No";
  revealAnswersAfterQuiz: "Yes" | "No";
  userAnswers: {};
}) => {
  const [toggleRevealAnswers, SetToggleRevealAnswers] = useState(false);

  const handleClose = () => {
    SetToggleRevealAnswers(!toggleRevealAnswers);
  };
  return (
    <>
      {!toggleRevealAnswers ? (
        <div className="grid border border-slate-300 rounded shadow-sm px-3 min-h-[500px] m-auto gap-4 md:gap-2 lg:grid-cols-2 py-8">
          <div className="flex items-center justify-center">
            <p className="text-[100px]">
              {(score / totalQuestions) * 100 > 80 ? "😎" : "😞"}
            </p>
          </div>
          <div className="flex flex-col border-l lg:border-slate-400 items-center justify-center">
            <p className="text-3xl">Your Score</p>
            <p className="text-slate-600">
              {((score / totalQuestions) * 100).toFixed(0)}
              {"%"}
            </p>
            <p className="text-slate-800 text-lg">
              {score} / {totalQuestions}
            </p>
            {allowRetakeQuiz === "Yes" && (
              <button
                onClick={() => {
                  clearState();
                  handleTryAgain();
                }}
                className={`bg-slate-500 px-10 rounded-lg py-1 mt-3 cursor-pointer`}
              >
                Try Again
              </button>
            )}

            <div className="mt-6">
              <p className="flex items-center gap-1">
                <span className="text-teal-700">
                  <IoCheckmarkDoneCircleOutline />
                </span>
                Correct Answers: {score}
              </p>
              <p className="flex items-center gap-1">
                <span className="text-red-700">
                  <IoIosCloseCircleOutline />
                </span>
                Incorrect Answers: {totalQuestions - score}
              </p>
            </div>
            <div className="flex justify-between gap-8 mt-10">
              <Link href={"/lms/client"}>
                <button
                  onClick={() => {
                    clearState();
                  }}
                  className="bg-slate-500 px-3 rounded py-1"
                >
                  Dashboard
                </button>
              </Link>
              <button
                disabled={revealAnswersAfterQuiz === "No"}
                onClick={() => handleClose()}
                className={`bg-slate-500 px-3 rounded py-1 ${
                  revealAnswersAfterQuiz === "No" &&
                  "cursor-not-allowed opacity-70"
                }`}
              >
                Answers
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <RevealAnswers
            userAnswers={userAnswers}
            totalQuestions={totalQuestions}
            questions={questions}
            handleClose={handleClose}
          />
        </>
      )}
    </>
  );
};

export default QuizCongratulationsCard;
