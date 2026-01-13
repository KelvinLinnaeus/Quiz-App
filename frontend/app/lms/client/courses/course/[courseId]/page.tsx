"use client";
import { CourseDataProps } from "@/app/lms/admin/courses/CreateCourse";
import { BackendUrl } from "@/utils/backendUrl";
import Container from "@/utils/Container";
import axios from "axios";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { CiLock } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import CourseLoading from "./CourseLoading";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const Course = () => {
  const params = useParams();
  const courseId = params.courseId;
  const [course, setCourse] = useState<CourseDataProps>();
  const [loading, setLoading] = useState(true);
  const loadingSection = new Array(4).fill(null);
  const { currentUser, token } = useSelector((state: RootState) => state.user);

  const router = useRouter();

  const fetchCourseData = useCallback(async () => {
    axios
      .get(`${BackendUrl}/lms/client/get-course-data/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res: any) => {
        setCourse(res.data.data);
        setLoading(false);
      })
      .catch((err: any) => {
        router.push("/lms/client/courses");
      });
  }, [courseId, router]);

  useEffect(() => {
    fetchCourseData();
  }, [fetchCourseData]);

  return (
    <Container>
      {loading ? (
        <CourseLoading />
      ) : (
        <div className="pb-8 flex gap-4 flex-col lg:flex-row">
          <div className="text-slate-600 flex-1 ">
            <div className="w-full relative h-[250px] bg-slate-400 rounded">
              <Image
                priority
                alt="Course Image"
                fill
                sizes="400px"
                className="rounded object-cover"
                src={course?.thumbnail || ""}
              />
            </div>

            <div className="">
              <div>
                <p className="font-bold text-xl my-2">Course Description</p>
                <p className="text-[17px] text-slate-600 ">{course?.title}</p>
                <p className="text-[15px]">{course?.description}</p>
              </div>

              <div>
                <p className="font-bold text-lg my-2">Course Content</p>
                <div className="grid gap-2">
                  {course?.sections.map((section, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between bg-slate-400  p-2 rounded">
                        {section.sectionTitle} <IoIosArrowDown />
                      </div>
                      <div className="">
                        {section.lessons.map((lesson, index) => (
                          <div
                            key={index}
                            className="flex flex-col md:flex-row justify-between bg-slate-200 border-b border-slate-100 px-2 py-1 "
                          >
                            <div className="flex  items-center gap-1">
                              {lesson.lessonTitle}
                            </div>
                            <p className="flex  items-center gap-1">
                              {lesson.videoDuration} mins
                              <CiLock />
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="text-slate-600 flex flex-col gap-3 lg:w-[300px] lg:border lg:border-slate-300 lg:p-5 lg:rounded lg:shadow-sm">
            <p className="font-bold text-xl my-2">
              {currentUser &&
              currentUser.plan &&
              currentUser.plan.planType !== "None" ? (
                <span>Purchased</span>
              ) : (
                `Price $ ${course?.price}`
              )}
            </p>
            <div>
              <button className="bg-slate-600 text-white px-4 py-1 rounded">
                {currentUser &&
                currentUser.plan &&
                currentUser.plan.planType !== "None"
                  ? "Enrolled"
                  : `Enroll Now`}
              </button>
            </div>
            <p>No any hidden charge</p>

            <div>
              <p className="font-bold text-xl my-2">What You{"'"}ll Learn </p>
              <ul className="list-disc px-5 flex flex-col gap-3">
                {course?.benefits.map(({ benefit }, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-bold text-xl my-2">Prerequisites </p>
              <ul className="list-disc px-5 flex flex-col gap-3">
                {course?.prerequisites.map(({ prerequisite }, index) => (
                  <li key={index}>{prerequisite}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-bold text-xl my-2">Tags</p>
              <div className="flex flex-wrap gap-3">
                {course?.tags.map((tag, index) => (
                  <button key={index} className="px-3 bg-slate-300 rounded">
                    {tag}{" "}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-bold text-xl my-2">Audience</p>
              <p>You will be enrolled in this Specialization</p>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default Course;
