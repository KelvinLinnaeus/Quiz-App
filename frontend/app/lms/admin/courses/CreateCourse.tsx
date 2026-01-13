import CourseContent from "@/components/lms/admin/create_course/CourseContent";
import CourseInformation from "@/components/lms/admin/create_course/CourseInformation";
import CourseOptions from "@/components/lms/admin/create_course/CourseOptions";
import CoursePreview from "@/components/lms/admin/create_course/CoursePreview";
import { RootState } from "@/redux/store";
import { BackendUrl } from "@/utils/backendUrl";
import { dummyCourseData } from "@/utils/dummyData";
import { ValidateCreateContentForm } from "@/utils/lms/ValidateCreateContentForm";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import toast from "react-hot-toast";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";

interface CreateCourseProps {
  toggle: () => void;
  courseData?: CourseDataProps;
  fetchData: () => void;
}

export interface CourseDataProps {
  _id?: any;
  title: string;
  description: string;
  price: any;
  discount: any;
  rating?: any;
  purchases?: any;
  createdAt?: string;
  tags: string[];
  level: string;
  subject: string;
  userClass: string;
  category: string;
  demoLink: string;
  prerequisites: { prerequisite: string }[];
  benefits: { benefit: string }[];
  thumbnail: string;
  sections: {
    sectionTitle: string;
    lessons: {
      lessonTitle: string;
      videoDescription: string;
      videoDuration: string;
      videoUrl: string;
      videoTitle: string;
    }[];
  }[];
}

const CreateCourse: React.FC<CreateCourseProps> = ({
  toggle,
  courseData,
  fetchData,
}) => {
  const { token } = useSelector((state: RootState) => state.user);
  const router = useRouter();
  const [thumbnail, setThumbnail] = useState(false);
  const [currentTab, setCurrentTab] = useState(0);
  const [data, setData] = useState<CourseDataProps>({
    title: "",
    description: "",
    price: "",
    discount: "",
    tags: [],
    level: "",
    userClass: "",
    subject: "",
    category: "",
    demoLink: "",
    prerequisites: [
      {
        prerequisite: "",
      },
    ],
    benefits: [
      {
        benefit: "",
      },
    ],
    thumbnail: "",
    sections: [
      {
        sectionTitle: "",
        lessons: [
          {
            lessonTitle: "",
            videoDescription: "",
            videoDuration: "",
            videoUrl: "",
            videoTitle: "",
          },
        ],
      },
    ],
  });

  useEffect(() => {
    // setData(dummyCourseData);
    if (courseData) {
      setData(courseData);
    }
  }, [courseData]);

  const handleAddThumbnail: any = (e: any) => {
    setThumbnail(true);
    const image = e.target.files[0];
    setThumbnail(image);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = event.target;

    setData((prev) => ({ ...prev, [id]: value }));
  };

  const courseCategories = [
    {
      category: "Course Information",
      component: (
        <CourseInformation
          data={data}
          handleAddThumbnail={handleAddThumbnail}
          handleChange={handleChange}
        />
      ),
    },
    {
      category: "Course Options",
      component: (
        <CourseOptions
          setData={setData}
          data={data}
          handleChange={handleChange}
        />
      ),
    },
    {
      category: "Course Content",
      component: (
        <CourseContent
          setData={setData}
          data={data}
          handleChange={handleChange}
        />
      ),
    },
    {
      category: "Course Preview",
      component: <CoursePreview data={data} />,
    },
  ];

  const handleNextTab = () => {
    if (currentTab < courseCategories.length - 1) {
      setCurrentTab((prev) => prev + 1);
    } else return;
  };
  const handlePreviousTab = () => {
    if (currentTab > 0) {
      setCurrentTab((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!ValidateCreateContentForm(data)) {
      return;
    }

    axios
      .post(`${BackendUrl}/lms/admin/create-course`, data, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        toast.success("Course Created Successfully");
        toggle();
        router.refresh();
      })
      .catch((err: any) => toast.error(err.response.data.message));
  };

  const handleEditCourse = async (e: any) => {
    e.preventDefault();

    axios
      .put(`${BackendUrl}/lms/admin/update-course`, data, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        toast.success("Course Updated Successfully");
        toggle();
        fetchData();
      })
      .catch((err: any) => toast.error(err.response.data.message));
  };

  return (
    <div className="flex gap-4">
      <div className="flex-1">
        <div className="justify-end items-center flex">
          <button
            onClick={toggle}
            className="bg-slate-300 rounded-full p-1 hover:bg-slate-200"
          >
            <MdClose />
          </button>
        </div>
        <div>{courseCategories[currentTab].component}</div>
        <div className="flex justify-between">
          <button
            disabled={currentTab === 0}
            onClick={handlePreviousTab}
            className={`bg-teal-600 py-1 px-8 rounded my-6 text-white ${
              currentTab === 0 && "invisible"
            }`}
          >
            Back
          </button>
          {currentTab < courseCategories.length - 1 ? (
            <button
              onClick={handleNextTab}
              className="bg-teal-600 py-1 px-8 rounded my-6 text-white"
            >
              Next
            </button>
          ) : courseData ? (
            <button
              onClick={handleEditCourse}
              className="bg-teal-600 py-1 px-8 rounded my-6 text-white"
            >
              Edit Course
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="bg-teal-600 py-1 px-8 rounded my-6 text-white"
            >
              Submit
            </button>
          )}
        </div>
      </div>

      <div className="hidden lg:flex flex-col gap-0">
        {courseCategories.map((course, index) => {
          return (
            <div key={index} className="cursor-default">
              <div className="flex gap-1 items-center">
                <IoIosCheckmarkCircle
                  className={`${
                    currentTab + 1 > index ? "text-blue-600" : "text-slate-500"
                  }`}
                  size={22}
                />
                <p>{course.category} </p>
              </div>
              {index < courseCategories.length - 1 && (
                <div
                  className={`h-6 w-[2px] rounded-lg  ml-2 ${
                    currentTab > index ? "bg-blue-600" : "bg-slate-500"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CreateCourse;
