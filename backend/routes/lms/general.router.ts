import { Router } from "express";
import { getAllCourses } from "../../controllers/lms/general.controller";

const router = Router();

router.get("/get-all-courses", getAllCourses);

export default router;
