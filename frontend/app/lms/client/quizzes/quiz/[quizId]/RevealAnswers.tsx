import React from "react";
import { MdClose } from "react-icons/md";
import { HiXMark } from "react-icons/hi2";
import { FcCheckmark } from "react-icons/fc";

interface RevealAnswersI {
  questions: {
    question: string;
    options: string[];
    answer: string;
  }[];
  handleClose: () => void;
  totalQuestions: number;
  userAnswers: {};
}

const RevealAnswers = ({
  handleClose,
  questions,
  totalQuestions,
  userAnswers,
}: RevealAnswersI) => {
  const alphabets = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"];
  console.log(userAnswers);
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <p className="text-slate-500">No Questions: {totalQuestions} </p>
        <p
          className="bg-slate-200 rounded-full p-1 hover:bg-red-200"
          onClick={() => handleClose()}
        >
          <MdClose />
        </p>
      </div>

      <div className="flex flex-col gap-1">
        {questions.map((question, index) => (
          <div key={index}>
            <div className="flex py-2">
              <span className=" mr-1">
                {index + 1}
                {"."}
              </span>
              <p>{question.question}</p>
            </div>

            <div className="flex flex-col pl-3 md:pl-6">
              {questions[index].options.map((choice, index) => (
                <div
                  key={index}
                  className={`flex gap-1 p-1 rounded-lg  cursor-pointer transition`}
                >
                  <span
                    className={`rounded-full  w-6 h-6 items-center flex justify-center ${
                      alphabets[index].toUpperCase() === question.answer &&
                      " bg-teal-900 text-white"
                    }`}
                  >
                    {alphabets[index]}
                    {alphabets[index].toUpperCase() !== question.answer && "."}
                  </span>
                  <p className="flex-1">{choice}</p>
                </div>
              ))}
              <p className="flex gap-2">
                <span className="text-slate-600 font-semibold">
                  Your Choice:
                </span>
                <span
                  className={`flex items-center gap-1 justify-center ${
                    userAnswers[`${question.question}`] === question.answer
                      ? "text-green-700"
                      : "text-red-800"
                  }`}
                >
                  {userAnswers[`${question.question}`]}
                  {userAnswers[`${question.question}`] === question.answer ? (
                    <FcCheckmark />
                  ) : (
                    <HiXMark />
                  )}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RevealAnswers;
