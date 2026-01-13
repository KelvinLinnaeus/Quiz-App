import { Router } from "express";
import {
  activateLMSPlan,
  applyCoupon,
  fetchDashboardInfo,
  fetchUserData,
  getClassCourses,
  getClassQuizzes,
  getCourseData,
  getQuizData,
  setUserProfile,
  submitNewQuiz,
  updatePassword,
} from "../../controllers/lms/client.controller";

const router = Router();

router.get("/get-course-data/:courseId", getCourseData);

router.post("/get-class-quizzes", getClassQuizzes);
router.post("/get-class-courses", getClassCourses);

router.get("/get-quiz-data/:quizId", getQuizData);

router.put("/plans", activateLMSPlan);

router.post("/submit-quiz", submitNewQuiz);

router.get("/fetch-user-data", fetchUserData);

router.post("/fetch-dashboard-info", fetchDashboardInfo);

router.post("/apply-coupon", applyCoupon);

router.post("/set-user-profile", setUserProfile);

router.post("/update-password", updatePassword);

export default router;
