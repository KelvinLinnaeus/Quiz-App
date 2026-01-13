import { CourseDataProps } from "@/app/lms/admin/courses/CreateCourse";
import Image from "next/image";

interface CoursePreviewProps {
  data: CourseDataProps;
}

const CoursePreview: React.FC<CoursePreviewProps> = ({ data: course }) => {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xl mb-2 font-semibold">Course Preview</p>

      <div className="relative h-[300px] w-full bg-slate-400 rounded mt-3">
        <Image
          fill
          sizes="300px"
          src={course.thumbnail}
          alt="Course Thumbnail"
        />
      </div>

      <div>
        <p className="font-semibold text-xl to-slate-600">{course.title}</p>
        <p className="text-base to-slate-600">{course.description}</p>
        <p>
          <span className="text-slate-500">Level{": "} </span>
          {course.level}
        </p>
        <p>
          <span className="text-slate-500">Category{": "} </span>
          {course.category}
        </p>
        <p>
          <span className="text-slate-500">Price{": "} </span>
          {"$"}
          {course.price}
        </p>
        {course.discount > 0 && (
          <p>
            <span className="text-slate-500">Discount{": "} </span>
            {course.discount}
            {"% OFF"}
          </p>
        )}
      </div>

      <div>
        <p className="font-semibold text-xl to-slate-600">
          What you will learn from this course
        </p>
        <div className="flex flex-col gap-2">
          {course.benefits.map(({ benefit }, index) => (
            <p key={index}>{benefit}</p>
          ))}
        </div>
      </div>

      <div>
        <p className="font-semibold text-xl to-slate-600">
          What are the prerequisites for starting this course
        </p>
        <div className="flex flex-col gap-2">
          {course.prerequisites.map(({ prerequisite }, index) => (
            <p key={index}>{prerequisite}</p>
          ))}
        </div>
      </div>

      <div>
        <p className="font-semibold text-xl to-slate-600">Course Details</p>
        <div className="flex flex-col gap-2">
          {course.sections.map(({ sectionTitle }, index) => (
            <p key={index}>{sectionTitle}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursePreview;
