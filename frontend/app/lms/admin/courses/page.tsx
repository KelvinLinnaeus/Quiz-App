"use client";

import { useState } from "react";
import CreateCourse from "./CreateCourse";
import ManageCourses from "./ManageCourses";
import Container from "@/utils/Container";

const Courses = () => {
  const [toggleCreateCourse, setToggleCreateCourse] = useState(true);

  const handleToggle = () => {
    setToggleCreateCourse(!toggleCreateCourse);
  };
  return (
    <Container>
      <div>
        {!toggleCreateCourse ? (
          <CreateCourse fetchData={() => {}} toggle={handleToggle} />
        ) : (
          <ManageCourses toggle={handleToggle} />
        )}
      </div>
    </Container>
  );
};

export default Courses;
