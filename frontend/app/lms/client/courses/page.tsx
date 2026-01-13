"use client";
import CourseCard from "@/components/lms/client/CourseCard";
import { BackendUrl } from "@/utils/backendUrl";
import Container from "@/utils/Container";
import axios from "axios";
import { useEffect, useState } from "react";
import { CourseDataProps } from "../../admin/courses/CreateCourse";
import { IoBookOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { FaPlayCircle } from "react-icons/fa";

const Courses = () => {
  const [courses, setCourses] = useState<CourseDataProps[]>();
  const [loading, setLoading] = useState(true);
  const [isCourseAvailable, setIsCourseAvailable] = useState(true);

  const loadingCourses = new Array(8).fill(null);
  const { currentUser, token } = useSelector((state: RootState) => state.user);
  const fetchData = async () => {
    axios
      .post(
        `${BackendUrl}/lms/client/get-class-courses`,
        { userClass: currentUser?.userClass },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res: any) => {
        if (res.data.data.length === 0) {
          setIsCourseAvailable(false);
        }
        setCourses(res.data.data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!isCourseAvailable) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center">
        <FaPlayCircle size={100} className="text-slate-500" />
        <h1 className=" md:text-xl lg:text-2xl font-bold text-slate-700 mt-4">
          Courses coming soon
        </h1>
      </div>
    );
  }

  return (
    <Container>
      {/* <div className="overflow-x-auto no-scrollbar flex gap-4">
        {subjects.map((subject, index) => (
          <CourseCategory image={""} title={subject} key={index} />
        ))}
      </div> */}

      <div className="flex flex-col md:grid md:grid-cols-2  lg:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-4  ">
        {loading ? (
          <>
            {loadingCourses.map((_, idx) => (
              <div
                key={idx}
                className="rounded  p-2 border border-slate-500 flex flex-col"
              >
                <div className="relative w-full h-[150px] li:h-[250px] md:h-[160px] aspect-square bg-slate-300 animate-pulse"></div>
                <div className="flex-1  flex flex-col justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 mt-1 bg-slate-300 h-6 animate-pulse " />
                    <p className="text-slate-500 bg-slate-300 animate-pulse my-1 h-6" />
                    <p className="flex items-center gap-2 text-slate-700">
                      <span className="bg-teal-400 px-2 py-1 rounded-xl">
                        <IoBookOutline />
                      </span>
                      <span className="w-6 h-6 animate-pulse bg-slate-300" />{" "}
                      Lessons
                    </p>
                  </div>

                  <div>
                    <div className="flex mt-1 gap-2">
                      <p className="w-6 h-6 animate-pulse bg-slate-300" />
                      <div className="bg-slate-300 h-6 flex-1 animate-pulse" />
                    </div>

                    <div>
                      <div className="w-full my-1 mt-1 bg-gray-200 rounded-full h-2.5 dark:bg-gray-300">
                        <div
                          className="bg-slate-300 animate-pulse h-2.5 rounded-full"
                          style={{
                            width: `${100}%`,
                          }}
                        ></div>
                      </div>

                      <div className="flex gap-1">
                        <span className="w-6 h-6 animate-pulse bg-slate-300" />
                        <span className="flex-1">Complete</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            {courses?.map((course, index) => (
              <CourseCard
                id={course._id}
                title={course.title}
                category={course.category}
                chapters={course.sections.length}
                image={course.thumbnail}
                percentageCompleted={course.rating}
                rating={course.rating}
                status={"2paid"}
                discount={course.discount}
                key={index}
                amount={20}
                purchased={currentUser && currentUser.plan.planType !== "None"}
              />
            ))}
          </>
        )}
      </div>
    </Container>
  );
};

export default Courses;
