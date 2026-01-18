import express from "express";
import {
  getStudent,
  createStudent,
  deleteStudent,
  updateStudent
} from "../controllers/studentControl.js";

const studentRouter = express.Router();

studentRouter.get("/", getStudent);
studentRouter.post("/", createStudent);
studentRouter.put("/:id", updateStudent);
studentRouter.delete("/:id", deleteStudent);

export default studentRouter;  