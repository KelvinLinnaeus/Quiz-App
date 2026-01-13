import { CourseDataProps } from "@/app/lms/admin/courses/CreateCourse";
import { QuizDataProps } from "@/app/lms/admin/quizzes/CreateQuiz";
import toast from "react-hot-toast";

export const ValidateCreateContentForm = (data: CourseDataProps) => {
  if (!data.title) {
    toast.error("Title is required");
    return false;
  }
  if (!data.description) {
    toast.error("Description is required");
    return false;
  }
  if (!data.price) {
    toast.error("Price is required");
    return false;
  }
  if (!data.tags) {
    toast.error("Tags are required");
    return false;
  }
  if (!data.level) {
    toast.error("Level is required");
    return false;
  }
  if (!data.category) {
    toast.error("Category is required");
    return false;
  }
  if (!data.thumbnail) {
    toast.error("Thumbnail is required");
    return false;
  }
  if (!data.prerequisites[0].prerequisite) {
    toast.error("At least one prerequisite is required");
    return false;
  } else if (
    data.prerequisites[data.prerequisites.length - 1].prerequisite.length === 0
  ) {
    toast.error("A prerequisite left empty");
    return false;
  }

  if (!data.benefits[0].benefit) {
    toast.error("At least one prerequisite is required");
    return false;
  } else if (data.benefits[data.benefits.length - 1].benefit.length === 0) {
    toast.error("A benefit left empty");
    return false;
  }

  let currentSection = 0;

  for (const section of data.sections) {
    currentSection++;

    if (!section.sectionTitle) {
      toast.error(`Section ${currentSection} title is required`);
      return false;
    }
    for (const lesson of section.lessons) {
      if (!lesson.lessonTitle) {
        toast.error(`Section ${currentSection} Lesson title is required`);
        return false;
      }
      if (!lesson.videoDescription) {
        toast.error(`Section ${currentSection} Video description is required`);
        return false;
      }
      if (!lesson.videoDuration) {
        toast.error(`Section ${currentSection} Video duration is required`);
        return false;
      }
      if (!lesson.videoUrl) {
        toast.error(`Section ${currentSection} Video URL is required`);
        return false;
      }
    }
  }

  return true;
};

export const ValidateQuizForm = (data: QuizDataProps) => {
  if (!data.name) {
    toast.error("Quiz Name Required");
    return false;
  }
  if (!data.duration) {
    toast.error("Quiz Duration Required");
    return false;
  }
  if (!data.linear) {
    toast.error("Quiz Linearity Required");
    return false;
  }
  if (!data.revealAnswersAfterQuiz) {
    toast.error("Quiz Reveal Answers After Quiz Required");
    return false;
  }
  if (!data.quizStartTime) {
    toast.error("Quiz Time Required");
    return false;
  }
  if (!data.randomize) {
    toast.error("Quiz Randomization Required");
    return false;
  }
  if (!data.userClass) {
    toast.error("Quiz Class Required");
    return false;
  }
  if (!data.subject) {
    toast.error("Quiz Subject Required");
    return false;
  }
  if (data.questionsArray.length === 0) {
    toast.error("Quiz Questions Required");
    return false;
  }

  if (!data.userClass) {
    toast.error("Class Required");
    return false;
  }
  if (!data.subject) {
    toast.error("Subject Required");
    return false;
  }
  if (!data.category) {
    toast.error("Category Required");
    return false;
  }
  // if (!data.thumbnail) {
  //   toast.error("Thumbnail is required");
  //   return false;
  // }

  return true;
};
