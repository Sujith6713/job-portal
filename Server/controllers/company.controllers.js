import { Company } from "../models/company.models.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

// ===============================
// REGISTER COMPANY
// ===============================
export const registerCompany = async (req, res) => {
  try {
    const { companyName } = req.body;

    if (!companyName) {
      return res.status(400).json({
        message: "Company name is required",
        success: false,
      });
    }

    let company = await Company.findOne({ companyName: companyName });

    if (company) {
      return res.status(400).json({
        message: "Company already exists",
        success: false,
      });
    }

    company = await Company.create({
      companyName: companyName,
      userId: req.id,
    });

    return res.status(201).json({
      message: "Company registered successfully",
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// ===============================
// GET ALL COMPANIES BY USER
// ===============================
export const getCompanyDetailsByUser = async (req, res) => {
  try {
    const userId = req.id;

    const companies = await Company.find({ userId: userId });

    return res.status(200).json({
      message: "Companies fetched successfully",
      companies: companies || [],
      success: true,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// ===============================
// GET COMPANY DETAILS BY ID
// ===============================
export const getCompanyDetailsById = async (req, res) => {
  try {
    const companyId = req.params.id;

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({
        message: "No company found",
        success: false,
      });
    }

    return res.status(200).json({
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// ===============================
// UPDATE COMPANY
// ===============================
export const updateCompany = async (req, res) => {
  try {
    const { companyName, description, website, location } = req.body;

    const file = req.file;

    let updateData = {
      companyName,
      description,
      website,
      location,
    };

    if (file) {
      const fileUri = getDataUri(file);

      const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

      updateData.logo = cloudResponse.secure_url;
    }

    const company = await Company.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.id,
      },
      updateData,
      {
        new: true,
      },
    );

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company information updated",
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// ===============================
// DELETE COMPANY
// ===============================
export const deleteCompany = async (req, res) => {
  try {
    const companyId = req.params.id;

    const company = await Company.findOne({
      _id: companyId,
      userId: req.id,
    });

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    await Company.findByIdAndDelete(companyId);

    return res.status(200).json({
      message: "Company deleted successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
