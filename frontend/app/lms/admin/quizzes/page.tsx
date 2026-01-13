"use client";
import { useState } from "react";
import CreateQuiz from "./CreateQuiz";
import ManageQuizzes from "./ManageQuizzes";
import Container from "@/utils/Container";

const Quizzes = () => {
  const [toggleAddQuiz, setToggleAddQuiz] = useState(true);

  const handleToggle = () => {
    setToggleAddQuiz(!toggleAddQuiz);
  };
  return (
    <Container>
      <div>
        {!toggleAddQuiz ? (
          <CreateQuiz fetchData={() => {}} toggle={handleToggle} />
        ) : (
          <ManageQuizzes toggle={handleToggle} />
        )}
      </div>
    </Container>
  );
};

export default Quizzes;
