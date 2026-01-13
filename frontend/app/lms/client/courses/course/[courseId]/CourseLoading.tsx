import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdKeyboardArrowRight } from "react-icons/md";

const CourseLoading = () => {
  return (
    <div className="pb-8 flex gap-4 flex-col lg:flex-row">
      <div className="text-slate-600 flex-1 ">
        <div className="w-full relative h-[250px] bg-slate-400 rounded animate-pulse" />

        <div className="px-3">
          <div>
            <p className="font-bold text-xl my-2">Course Description</p>
            <p className="text-[15px] w-full animate-pulse bg-slate-300 h-[120px]" />
          </div>

          <div>
            <p className="font-bold text-lg my-2">Course Content</p>
            <div className="grid gap-2">
              <div>
                <p className="flex items-center justify-end bg-slate-400 p-2 rounded  w-full animate-pulse h-[30px]">
                  <MdKeyboardArrowRight />
                </p>
              </div>
              {Array(4)
                .fill(null)
                .map((_,index) => (
                  <div
                    key={index}
                    className="flex items-center justify-end bg-slate-200  p-2 rounded  w-full animate-pulse"
                  >
                    <IoIosArrowDown />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      <div className="text-slate-600 flex flex-col gap-3 lg:w-[300px] lg:border lg:border-slate-300 lg:p-5 lg:rounded lg:shadow-sm">
        <div className="font-bold text-xl my-2 flex gap-1 items-center">
          Price {"$"}
          <p className="w-[30px] h-full max-h-[23px] animate-pulse bg-slate-300"></p>
        </div>
        <div>
          <button className=" text-white px-4 py-1 rounded  bg-slate-600">
            Enroll Now
          </button>
        </div>
        <p>No any hidden charge</p>

        <div>
          <p className="font-bold text-xl my-2">What You{"'"}ll Learn </p>
          <ul className="list-disc px-5 flex flex-col gap-3 ">
            {Array(4)
              .fill(null)
              .map((_, index) => (
                <li
                  key={index}
                  className="w-full animate-pulse bg-slate-300"
                ></li>
              ))}
          </ul>
        </div>

        <div>
          <p className="font-bold text-xl my-2">Materials Include </p>
          <ul className="list-disc px-5 flex flex-col gap-3">
            {Array(4)
              .fill(null)
              .map((_, index) => (
                <li
                  key={index}
                  className="w-full animate-pulse bg-slate-300"
                ></li>
              ))}
          </ul>
        </div>

        <div>
          <p className="font-bold text-xl my-2">Requirements</p>
          <ul className="list-disc px-5 text-[14px] flex flex-col gap-3">
            {Array(3)
              .fill(null)
              .map((_, index) => (
                <li
                  key={index}
                  className="w-full animate-pulse bg-slate-300"
                ></li>
              ))}
          </ul>
        </div>

        <div>
          <p className="font-bold text-xl my-2">Tags</p>
          <div className="flex gap-3">
            {Array(3)
              .fill(null)
              .map((_, index) => (
                <button
                  key={index}
                  className="px-3 bg-slate-300 rounded animate-pulse h-[30px] w-[80px] "
                />
              ))}
          </div>
        </div>

        <div>
          <p className="font-bold text-xl my-2">Audience</p>
          <p className="w-full animate-pulse bg-slate-300 h-[30px] " />
        </div>
      </div>
    </div>
  );
};

export default CourseLoading;
