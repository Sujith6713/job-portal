import express from "express";

import {
  getCompanyDetailsById,
  getCompanyDetailsByUser,
  registerCompany,
  updateCompany,
  deleteCompany,
} from "../controllers/company.controllers.js";

import authUser from "../middlewares/authUser.js";

import { singleUpload } from "../middlewares/multer.js";

const companyRouter = express.Router();

// Register company
companyRouter.post("/register", authUser, registerCompany);

// Get all companies of logged-in user
companyRouter.get("/get", authUser, getCompanyDetailsByUser);

// Get company by ID
companyRouter.get("/get/:id", authUser, getCompanyDetailsById);

// Update company
companyRouter.post("/update/:id", authUser, singleUpload, updateCompany);

// Delete company
companyRouter.delete("/delete/:id", authUser, deleteCompany);

export default companyRouter;
