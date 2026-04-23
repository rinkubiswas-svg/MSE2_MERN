const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  createGrievance,
  getAllGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
  searchGrievances,
} = require("../controllers/grievanceController");

router.post("/", protect, createGrievance);
router.get("/", protect, getAllGrievances);
router.get("/search", protect, searchGrievances);
router.get("/:id", protect, getGrievanceById);
router.put("/:id", protect, updateGrievance);
router.delete("/:id", protect, deleteGrievance);

module.exports = router;