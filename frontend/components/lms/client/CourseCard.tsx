"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Rating } from "@mui/material";

import { IoBookOutline } from "react-icons/io5";
import Link from "next/link";

interface CourseCardProps {
  title: string;
  image: string;
  category: string;
  chapters: number;
  percentageCompleted: number;
  status: string;
  amount: number;
  rating: number;
  id: string;
  discount: number;
  purchased: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  image,
  category,
  chapters,
  percentageCompleted,
  status,
  amount,
  rating,
  discount,
  purchased,
}) => {
  const router = useRouter();
  const formatCourseTitle = (value: string) => {
    if (value.length > 45) {
      return value.substring(0, 45) + "...";
    }

    return value;
  };

  return (
    <Link
      href={`/lms/client/courses/course/${id}`}
      className="rounded  p-2 border border-slate-300 shadow flex flex-col bg-slate-50 bg-gradient-to-br from-slate-50 to-slate-100"
    >
      <div className="relative w-full h-[150px] li:h-[250px] md:h-[160px] aspect-square">
        <Image
          priority
          className="rounded"
          src={image}
          sizes="200px"
          fill
          style={{
            objectFit: "cover",
          }}
          alt={title}
        />
      </div>

      <div className="flex-1  flex flex-col justify-between">
        <div>
          <p className="font-semibold text-slate-900 mt-1 ">
            {formatCourseTitle(title)}
          </p>
          <p className="text-slate-500 truncate">{category}</p>
          <p className="flex items-center gap-2 text-slate-700">
            <span className="bg-teal-400 px-2 py-1 rounded-xl">
              <IoBookOutline />
            </span>
            {chapters} Lessons
          </p>
        </div>

        <div>
          <div className="flex gap-2">
            <p>{rating}</p>
            <Rating value={rating} readOnly precision={0.5} />
          </div>

          {status === "paid" ? (
            <div>
              <div className="w-full my-1 mt-1 bg-gray-200 rounded-full h-2.5 dark:bg-gray-400">
                <div
                  className="bg-teal-400 h-2.5 rounded-full"
                  style={{
                    width: `${
                      percentageCompleted > 100 ? "100" : percentageCompleted
                    }%`,
                  }}
                ></div>
              </div>

              <p>{percentageCompleted}% Complete</p>
            </div>
          ) : (
            <div className="mt-1 flex gap-3 ">
              <p className="font-semibold text-slate-900">
                {purchased ? <span>View Course</span> : `$ ${amount}`}
              </p>
              {!purchased && discount > 0 && (
                <p className="line-through font-light text-slate-500">
                  {"$"}
                  {amount + discount}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
