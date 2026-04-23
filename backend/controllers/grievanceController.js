const Grievance = require("../models/Grievance");

const createGrievance = async (req, res) => {
  try {
    const { title, description, category, status } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        message: "Title, description and category are required.",
      });
    }

    const grievance = await Grievance.create({
      title,
      description,
      category,
      status: status || "Pending",
      student: req.student._id,
    });

    res.status(201).json({
      message: "Grievance submitted successfully.",
      grievance,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating grievance.",
      error: error.message,
    });
  }
};

const getAllGrievances = async (req, res) => {
  try {
    const grievances = await Grievance.find({
      student: req.student._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(grievances);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching grievances.",
      error: error.message,
    });
  }
};

const getGrievanceById = async (req, res) => {
  try {
    const grievance = await Grievance.findOne({
      _id: req.params.id,
      student: req.student._id,
    });

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found." });
    }

    res.status(200).json(grievance);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching grievance.",
      error: error.message,
    });
  }
};

const updateGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findOne({
      _id: req.params.id,
      student: req.student._id,
    });

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found." });
    }

    const updated = await Grievance.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title ?? grievance.title,
        description: req.body.description ?? grievance.description,
        category: req.body.category ?? grievance.category,
        status: req.body.status ?? grievance.status,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Grievance updated successfully.",
      grievance: updated,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating grievance.",
      error: error.message,
    });
  }
};

const deleteGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findOne({
      _id: req.params.id,
      student: req.student._id,
    });

    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found." });
    }

    await grievance.deleteOne();

    res.status(200).json({
      message: "Grievance deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting grievance.",
      error: error.message,
    });
  }
};

const searchGrievances = async (req, res) => {
  try {
    const { title } = req.query;

    const query = {
      student: req.student._id,
      title: { $regex: title || "", $options: "i" },
    };

    const grievances = await Grievance.find(query).sort({ createdAt: -1 });

    res.status(200).json(grievances);
  } catch (error) {
    res.status(500).json({
      message: "Error searching grievances.",
      error: error.message,
    });
  }
};

module.exports = {
  createGrievance,
  getAllGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
  searchGrievances,
};