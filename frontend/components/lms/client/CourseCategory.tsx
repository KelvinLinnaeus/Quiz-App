import Image from "next/image";

interface CourseCategoriesProps {
  image: string;
  title: string;
}

const CourseCategory: React.FC<CourseCategoriesProps> = ({ image, title }) => {
  return (
    <div className="flex flex-row gap-2 border rounded-full px-4 py-1 items-center cursor-pointer">
      {/* <Image sizes="20px" width={20} height={10} src={image} alt="Category" /> */}
      <p>{title}</p>
    </div>
  );
};

export default CourseCategory;
