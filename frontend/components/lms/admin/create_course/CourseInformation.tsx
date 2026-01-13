import { CourseDataProps } from "@/app/lms/admin/courses/CreateCourse";
import {
  classData,
  classes,
  courseCategories,
  educationalLevel,
  subjects,
} from "@/utils/lms/utils";

interface CourseInformationProps {
  handleAddThumbnail: () => void;
  handleChange: (e: any) => void;
  data: CourseDataProps;
}

const CourseInformation: React.FC<CourseInformationProps> = ({
  handleAddThumbnail,
  handleChange,
  data,
}) => {
  return (
    <div>
      <p className="text-xl mb-2 font-semibold">Course Information</p>
      <form className="flex flex-col gap-6">
        <div className="grid gap-2 items-center">
          <label htmlFor="title">Course Name</label>
          <input
            required
            onChange={handleChange}
            value={data.title}
            id="title"
            type="text"
            placeholder="Course Title"
            className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
          />
        </div>

        <div className="grid gap-2 items-center">
          <label htmlFor="description">Course Description</label>
          <textarea
            onChange={handleChange}
            value={data.description}
            id="description"
            placeholder="Course Description"
            className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded min-h-[200px] max-h-[200px] input-gradient"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-2 items-center">
            <label htmlFor="price">Course Price</label>
            <input
              onChange={handleChange}
              value={data.price}
              id="price"
              type="text"
              placeholder="Course Price"
              className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
            />
          </div>
          <div className="grid gap-2 items-center">
            <label htmlFor="discount">Course Discount {"(Optional)"} </label>
            <input
              id="discount"
              value={data.discount}
              onChange={handleChange}
              type="text"
              placeholder="Course Discount"
              className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-2 items-center">
            <label htmlFor="tags">
              Course Tags{" "}
              <span className="text-slate-500">{"(, Separated)"}</span>{" "}
            </label>
            <input
              id="tags"
              onChange={handleChange}
              value={data.tags}
              type="text"
              placeholder="Course Tags"
              className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
            />
          </div>
          <div className="grid gap-2 items-center">
            <label htmlFor="level">Course Level </label>
            {/* <input
              type="text"
              id="level"
              onChange={handleChange}
              value={data.level}
              placeholder="Course Level"
              className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
            /> */}
            <select
              id="level"
              className="input-gradient outline-none py-1 px-2 rounded capitalize"
              required
              value={data.level}
              onChange={handleChange}
            >
              <option hidden value="">
                Select Level
              </option>
              {educationalLevel.map((subject, index) => (
                <option key={index} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>
        </div>

        {data.level !== "General" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="grid gap-2 items-center">
              <label htmlFor="class">Class </label>
              <select
                onChange={handleChange}
                value={data.userClass}
                className="py-2 input-gradient outline-none rounded pl-2 capitalize"
                required
                id="userClass"
              >
                {data.level.length === 0 ? (
                  <option value="" hidden>
                    Select Level First
                  </option>
                ) : (
                  <>
                    <option value="" hidden>
                      Select Class
                    </option>
                    {classData[`${data.level}`].map(
                      (userClass: string, index: number) => (
                        <option key={index} value={userClass}>
                          {userClass}
                        </option>
                      )
                    )}
                  </>
                )}
              </select>
            </div>

            <div className="grid gap-2 items-center">
              <label htmlFor="subject">Course Subject</label>
              <select
                id="subject"
                className="input-gradient outline-none py-1 px-2 rounded"
                value={data.subject}
                onChange={handleChange}
              >
                <option hidden value="">
                  Select Subject
                </option>
                {subjects.map((subject, index) => (
                  <option key={index} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-2 items-center">
            <label htmlFor="category">Course Category</label>
            <select
              onChange={handleChange}
              value={data.category}
              id="category"
              className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
            >
              <option value="" hidden>
                Select Category
              </option>
              {courseCategories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2 items-center">
            <label htmlFor="demoLink">Demo Link {"(Optional)"} </label>
            <input
              id="demoLink"
              onChange={handleChange}
              value={data.demoLink}
              type="text"
              placeholder="Demo Link"
              className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
            />
          </div>
        </div>

        {/* <label
          id="thumbnail"
          className="border input-gradient cursor-pointer h-20 rounded items-center flex justify-center text-slate-600"
        >
          Click to Add Course Thumbnail
          <input
            type="file"
            id="thumbnail"
            onClick={handleAddThumbnail}
            className="hidden"
          />
        </label> */}
        <div className="grid gap-2 items-center">
          <label htmlFor="thumbnail">Course Thumbnail</label>
          <input
            required
            onChange={handleChange}
            value={data.thumbnail}
            id="thumbnail"
            type="text"
            placeholder="Course Image URL"
            className="py-1 px-2 bg-transparent border border-slate-600 w-full rounded input-gradient"
          />
        </div>
      </form>
    </div>
  );
};

export default CourseInformation;
