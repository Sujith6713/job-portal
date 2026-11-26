import { Job } from "../models/job.models.js";

// ===============================
// POST JOB
// role === "recruiter"
// ===============================
export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      requirements,
      salary,
      jobType,
      experience,
      position,
      companyId,
    } = req.body;

    const userId = req.id;

    // Check required fields
    if (
      !title ||
      !description ||
      !location ||
      !requirements ||
      !salary ||
      experience === undefined ||
      experience === null ||
      !jobType ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    // Create job
    const job = await Job.create({
      title: title.trim(),
      description: description.trim(),
      location: location.trim(),
      requirements: Array.isArray(requirements)
        ? requirements
        : requirements.split(",").map((item) => item.trim()),
      salary: Number(salary),
      jobType,
      experienceLevel: Number(experience),
      position: Number(position),
      company: companyId,
      created_by: userId,
    });

    console.log("JOB CREATED SUCCESSFULLY:", job);

    return res.status(201).json({
      message: "New job created",
      job,
      success: true,
    });
  } catch (error) {
    console.log("POST JOB ERROR:", error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// ===============================
// GET ALL JOBS
// role === "student"
// ===============================
export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const query = {
      $or: [
        {
          title: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          description: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    };

    const jobs = await Job.find(query)
      .populate({
        path: "company",
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Jobs found",
      jobs,
      success: true,
    });
  } catch (error) {
    console.log("GET ALL JOBS ERROR:", error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// ===============================
// GET JOB BY ID
// role === "student"
// ===============================
export const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;

    const job = await Job.findById(jobId).populate({
      path: "applications",
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Job found",
      job,
      success: true,
    });
  } catch (error) {
    console.log("GET JOB BY ID ERROR:", error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// ===============================
// GET RECRUITER JOBS
// role === "recruiter"
// ===============================
export const getRecruiterJobs = async (req, res) => {
  try {
    const recruiterId = req.id;

    const jobs = await Job.find({
      created_by: recruiterId,
    })
      .populate({
        path: "company",
      })
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      message: "Jobs found",
      jobs,
      success: true,
    });
  } catch (error) {
    console.log("GET RECRUITER JOBS ERROR:", error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
