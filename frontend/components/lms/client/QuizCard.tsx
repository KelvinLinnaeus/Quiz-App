"use client";

import Image from "next/image";
import { useState } from "react";
import { FaPlayCircle } from "react-icons/fa";
import { QuizDataProps } from "@/app/lms/admin/quizzes/CreateQuiz";
import Link from "next/link";
import dayjs from "dayjs";

export interface QuizCardProps {
  data: QuizDataProps;
}

const QuizCard: React.FC<QuizCardProps> = ({ data }) => {
  const [toggleOptions, setToggleOptions] = useState(false);
  let endTime = new Date(data.quizStartTime);
  endTime.setMinutes(endTime.getMinutes() + data.duration);

  return (
    <Link
      href={`/lms/client/quizzes/quiz/${data._id}`}
      className="rounded relative  p-2 border border-slate-300 shadow flex flex-col gap-3"
    >
      <div className=" bg-slate-100 bg-gradient-to-b from-indigo-500 to-teal-400  rounded  relative w-full  li:h-[250px] h-[190px] lg:h-[200px] flex justify-center items-center text-white font-bold text-3xl text-center aspect-square p-4 hover:from-teal-400 ease-in-out transition-all duration-500 hover:to-indigo-500 ">
        <p>{data.name}</p>
        {data.retake === "No" && (
          <>
            <p
              onClick={() => setToggleOptions(!toggleOptions)}
              className="absolute left-2 text-white bottom-2 cursor-pointer font-bold text-sm"
            >
              {dayjs(data.quizStartTime).format("h:mm")}
            </p>
            <p
              onClick={() => setToggleOptions(!toggleOptions)}
              className="absolute right-2 text-red-500 bottom-2 cursor-pointer font-bold text-sm"
            >
              {dayjs(`${endTime}`).format("h:mm A")}
            </p>
          </>
        )}
      </div>

      <div>
        <div className="flex justify-between">
          <p className="text-slate-700">
            <span className="font-semibold ">{"Questions: "} </span>
            {data.numberOfQuestions}{" "}
          </p>
          <span className="text-slate-700">{data.duration}mins</span>
        </div>
        <div className="flex justify-between mt-3">
          <div className="text-teal-600 flex">
            {data.retake === "No" ? (
              <>{dayjs(data.quizStartTime).format("dddd MMMM D")}</>
            ) : (
              "Infinite Resubmissions"
            )}
          </div>
          <span className="text-teal-600 cursor-pointer">
            <FaPlayCircle size={22} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default QuizCard;
