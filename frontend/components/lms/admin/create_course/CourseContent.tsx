import { CourseDataProps } from "@/app/lms/admin/courses/CreateCourse";
import { useState } from "react";
import { IoMdAddCircle } from "react-icons/io";
import { IoCloseCircleOutline } from "react-icons/io5";
import {
  MdEdit,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdDelete,
  MdOutlineDeleteOutline,
} from "react-icons/md";

interface CourseContentProps {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  data: CourseDataProps;
  setData: React.Dispatch<React.SetStateAction<CourseDataProps>>;
}

const CourseContent: React.FC<CourseContentProps> = ({
  handleChange,
  data,
  setData,
}) => {
  const [toggleLesson, setToggleLesson] = useState<{ [key: string]: boolean }>(
    {}
  );

  const handleToggleLesson = (sectionIndex: number, lessonIndex: number) => {
    const key = `${sectionIndex}-${lessonIndex}`;
    setToggleLesson((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleDeleteLesson = (sectionIndex: number, lessonIndex: number) => {
    setData((prev: any) => {
      const updatedSections = prev.sections.map(
        (section: any, sIndex: number) => {
          if (sIndex === sectionIndex) {
            // Only allow deletion if there are more than one lessons
            if (section.lessons.length > 1) {
              const updatedLessons = section.lessons.filter(
                (_: any, lIndex: number) => lIndex !== lessonIndex
              );
              return {
                ...section,
                lessons: updatedLessons,
              };
            }
          }
          return section;
        }
      );

      return {
        ...prev,
        sections: updatedSections,
      };
    });

    setToggleLesson((prev) =>
      Object.keys(prev).reduce((acc, key) => {
        const [secIndex, lesIndex] = key.split("-");
        if (
          parseInt(secIndex) === sectionIndex &&
          parseInt(lesIndex) === lessonIndex
        ) {
          return acc;
        }
        acc[key] = prev[key];
        return acc;
      }, {} as { [key: string]: boolean })
    );
  };

  const handleDeleteSection = (sectionIndex: number) => {
    setData((prev: any) => {
      // Only allow deletion if there are more than one section
      if (prev.sections.length > 1) {
        const updatedSections = prev.sections.filter(
          (_: any, sIndex: number) => sIndex !== sectionIndex
        );

        return {
          ...prev,
          sections: updatedSections,
        };
      }
      return prev;
    });

    setToggleLesson((prev) =>
      Object.keys(prev).reduce((acc, key) => {
        const [secIndex] = key.split("-");
        if (parseInt(secIndex) === sectionIndex) {
          return acc;
        }
        acc[key] = prev[key];
        return acc;
      }, {} as { [key: string]: boolean })
    );
  };

  const handleAddNewLesson = (sectionIndex: number) => {
    const newLesson = {
      lessonTitle: "",
      videoDescription: "",
      videoDuration: "",
      videoTitle: "",
      videoUrl: "",
    };

    // Updating data state to add the new lesson
    setData((prev: any) => {
      const updatedSections = prev.sections.map(
        (section: any, index: number) => {
          if (index === sectionIndex) {
            return {
              ...section,
              lessons: [...section.lessons, newLesson],
            };
          }
          return section;
        }
      );

      return {
        ...prev,
        sections: updatedSections,
      };
    });

    // Updating toggleLesson state for the new lesson
    setToggleLesson((prev) => ({
      ...prev,
      [`${sectionIndex}-${data.sections[sectionIndex].lessons.length}`]: true,
    }));
  };

  const handleAddNewSection = () => {
    const newSection = {
      sectionTitle: "",
      lessons: [
        {
          lessonTitle: "",
          videoDescription: "",
          videoDuration: "",
          videoTitle: "",
          videoUrl: "",
        },
      ],
    };

    setData((prev: any) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));

    const newSectionIndex = data.sections.length;

    setToggleLesson((prev) => ({
      ...prev,
      [`${newSectionIndex}-0`]: true,
    }));
  };

  const handleSectionTitleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    sectionIndex: number
  ) => {
    const { value } = e.target;
    setData((prev: any) => {
      const updatedSections = prev.sections.map((section: any, index: number) =>
        index === sectionIndex ? { ...section, sectionTitle: value } : section
      );

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  const handleLessonChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    sectionIndex: number,
    lessonIndex: number
  ) => {
    const { id, value } = e.target;
    setData((prev: any) => {
      const updatedSections = prev.sections.map(
        (section: any, sIndex: number) =>
          sIndex === sectionIndex
            ? {
                ...section,
                lessons: section.lessons.map((lesson: any, lIndex: number) =>
                  lIndex === lessonIndex ? { ...lesson, [id]: value } : lesson
                ),
              }
            : section
      );

      return {
        ...prev,
        sections: updatedSections,
      };
    });
  };

  return (
    <div>
      <p className="text-xl mb-2 font-bold">Course Content</p>

      <div className="flex flex-col gap-3">
        {data.sections.map((section, sectionIndex) => (
          <div
            key={sectionIndex}
            className="flex flex-col gap-4 bg-slate-300 p-2"
          >
            <div className="flex items-center gap-4">
              <input
                onChange={(e) => handleSectionTitleChange(e, sectionIndex)}
                value={section.sectionTitle}
                type="text"
                className="bg-transparent outline-none font-semibold"
                placeholder="Untitled Section"
              />
              {data.sections.length > 1 && (
                <MdOutlineDeleteOutline
                  onClick={() => handleDeleteSection(sectionIndex)}
                  className="cursor-pointer text-slate-800"
                  size={20}
                />
              )}
            </div>

            <div className="flex flex-col gap-3">
              {section.lessons.map((lesson, lessonIndex) => {
                const key = `${sectionIndex}-${lessonIndex}`;
                return (
                  <div key={key} className="flex flex-col gap-4">
                    <div className="flex justify-between">
                      <p className="capitalize">{`${lessonIndex + 1}. ${
                        lesson.lessonTitle || `Lesson ${lessonIndex + 1}`
                      }`}</p>
                      <div className="flex items-center gap-2">
                        {section.lessons.length > 1 && (
                          <IoCloseCircleOutline
                            onClick={() =>
                              handleDeleteLesson(sectionIndex, lessonIndex)
                            }
                            className="cursor-pointer text-red-400"
                            size={20}
                          />
                        )}
                        <p
                          onClick={() =>
                            handleToggleLesson(sectionIndex, lessonIndex)
                          }
                          className="cursor-pointer flex items-center"
                        >
                          {!toggleLesson[key] ? (
                            <MdKeyboardArrowDown
                              className="text-slate-600"
                              size={24}
                            />
                          ) : (
                            <MdKeyboardArrowUp
                              size={24}
                              className="text-slate-600"
                            />
                          )}
                        </p>
                      </div>
                    </div>

                    {toggleLesson[key] && (
                      <div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="lessonTitle">Lesson Title</label>
                          <input
                            onChange={(e) =>
                              handleLessonChange(e, sectionIndex, lessonIndex)
                            }
                            value={lesson.lessonTitle}
                            type="text"
                            id="lessonTitle"
                            placeholder="Lesson Title"
                            className="input-gradient w-full p-1 rounded"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <label htmlFor="videoUrl">Video URL</label>
                          <input
                            onChange={(e) =>
                              handleLessonChange(e, sectionIndex, lessonIndex)
                            }
                            value={lesson.videoUrl}
                            type="text"
                            id="videoUrl"
                            placeholder="Video URL"
                            className="input-gradient w-full p-1 rounded"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <label htmlFor="videoDuration">
                            Video Duration (in minutes)
                          </label>
                          <input
                            onChange={(e) =>
                              handleLessonChange(e, sectionIndex, lessonIndex)
                            }
                            value={lesson.videoDuration}
                            type="number"
                            id="videoDuration"
                            placeholder="Video Duration"
                            className="input-gradient w-full p-1 rounded"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <label htmlFor="videoDescription">
                            Video Description
                          </label>
                          <textarea
                            onChange={(e) =>
                              handleLessonChange(e, sectionIndex, lessonIndex)
                            }
                            value={lesson.videoDescription}
                            id="videoDescription"
                            placeholder="Video Description"
                            className="input-gradient w-full p-1 rounded min-h-[200px] max-h-[200px]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p
              onClick={() => handleAddNewLesson(sectionIndex)}
              className="items-center flex gap-1 cursor-pointer text-base"
            >
              <IoMdAddCircle className="text-slate-700" /> Add New Lesson
            </p>
          </div>
        ))}
      </div>

      <p
        onClick={handleAddNewSection}
        className="items-center flex gap-1 mt-10 cursor-pointer"
      >
        <IoMdAddCircle className="text-slate-800" /> Add New Section
      </p>
    </div>
  );
};

export default CourseContent;
