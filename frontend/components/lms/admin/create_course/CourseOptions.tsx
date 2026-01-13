import { CourseDataProps } from "@/app/lms/admin/courses/CreateCourse";
import { IoMdAdd } from "react-icons/io";

interface CourseOptionsProps {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  data: CourseDataProps;
  setData: React.Dispatch<React.SetStateAction<CourseDataProps>>;
}

const CourseOptions: React.FC<CourseOptionsProps> = ({
  handleChange,
  data,
  setData,
}) => {
  const addNewBenefit = () => {
    const verifyBenefit = data.benefits[data.benefits.length - 1].benefit;
    if (data.benefits.length > 0 && verifyBenefit.length > 0) {
      setData((prev: any) => {
        const newBenefit = {
          benefit: "",
        };

        return {
          ...prev,
          benefits: [...prev.benefits, newBenefit],
        };
      });
    }
  };

  const addNewPrerequisite = () => {
    const verifyPrerequisite =
      data.prerequisites[data.prerequisites.length - 1].prerequisite;
    if (data.prerequisites.length > 0 && verifyPrerequisite.length > 0) {
      setData((prev: any) => {
        const newPrerequisite = {
          prerequisite: "",
        };

        return {
          ...prev,
          prerequisites: [...prev.prerequisites, newPrerequisite],
        };
      });
    }
  };

  const handleBenefitChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;
    setData((prev: any) => {
      const updatedBenefits = [...prev.benefits];
      updatedBenefits[index] = { ...updatedBenefits[index], benefit: value };
      return { ...prev, benefits: updatedBenefits };
    });
  };

  const handlePrerequisiteChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;
    setData((prev: any) => {
      const updatedPrerequisites = [...prev.prerequisites];
      updatedPrerequisites[index] = {
        ...updatedPrerequisites[index],
        prerequisite: value,
      };
      return { ...prev, prerequisites: updatedPrerequisites };
    });
  };

  return (
    <div>
      <p className="text-xl mb-2 font-semibold">Course Options</p>
      <div>
        <p className=" text-slate-800">
          What are the benefits for the students in this course?
        </p>
        <div className="mt-3 flex flex-col gap-3">
          {data.benefits.map((benefit, index) => (
            <input
              key={index}
              onChange={(e) => handleBenefitChange(e, index)}
              type="text"
              value={benefit.benefit}
              className="w-full input-gradient py-1 px-2 rounded"
            />
          ))}
        </div>
        <IoMdAdd
          onClick={addNewBenefit}
          className="my-3 cursor-pointer bg-slate-400 p-1 rounded-full"
          size={20}
        />
      </div>

      <div>
        <p className=" text-slate-800">
          What are the prerequisites for starting this course?
        </p>
        <div className="mt-3 flex flex-col gap-3">
          {data.prerequisites.map((prerequisite, index) => (
            <input
              key={index}
              onChange={(e) => handlePrerequisiteChange(e, index)}
              type="text"
              value={prerequisite.prerequisite}
              className="w-full input-gradient py-1 px-2 rounded"
            />
          ))}
        </div>
        <IoMdAdd
          onClick={addNewPrerequisite}
          className="my-3 cursor-pointer bg-slate-400 p-1 rounded-full"
          size={20}
        />
      </div>
    </div>
  );
};

export default CourseOptions;
