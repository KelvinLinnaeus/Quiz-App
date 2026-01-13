import { Router } from "express";
import {
  CreateCourse,
  createQuiz,
  deleteCourse,
  deleteQuiz,
  fetchDashboardInfo,
  getAllQuizzes,
  updateCourse,
  updateQuiz, 
  getAllUsers,
  deleteUser
} from "../../controllers/lms/admin.controller";
import { fetchUserData,  } from "../../controllers/lms/client.controller";

const router = Router();

router.post("/create-course", CreateCourse);
router.post("/create-quiz", createQuiz);
router.delete("/delete-course/:id", deleteCourse);
router.put("/update-course", updateCourse);

router.delete("/delete-quiz/:id", deleteQuiz);
router.put("/update-quiz", updateQuiz);
router.get("/get-all-quizzes", getAllQuizzes);

router.get("/fetch-user-data", fetchUserData);
router.get("/get-all-users", getAllUsers);
router.delete("/delete-user/:id", deleteUser);

router.get("/fetch-dashboard-info", fetchDashboardInfo);

export default router;
