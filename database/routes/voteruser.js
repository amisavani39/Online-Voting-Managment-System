var express = require("express");
var router = express.Router();
const multer = require("multer");
const VOTERADMIN = require("../model/voteradmin");
const VOTERUSER = require("../model/voteruser");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/images");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + file.originalname);
  },
});

const upload = multer({ storage: storage });

//create


router.post("/add", upload.single("image"), async function (req, res, next) {
  try {
    if (!req.file) {
      throw new Error("Image file is missing!");
    }

    if (
      // !req.body.voterid ||
      !req.body.name ||
      !req.body.ano ||
      !req.body.gender ||
      !req.body.cname ||
      !req.body.category ||
      !req.body.year
    ) {
      throw new Error("voterid ,Name, Aadhar number, gender, candidate name, category, or year is missing!");
    }

    const age = parseInt(req.body.year, 10);
    if (isNaN(age) || age < 18) {
      throw new Error("Age must be at least 18!");
    }

    const aadharRegex = /^\d{12}$/;
    if (!aadharRegex.test(req.body.ano)) {
      throw new Error("Aadhar card number must be exactly 12 digits.");
    }

    // Ensure we reference `req.body.ano` properly
    const existingUser = await VOTERUSER.findOne({ ano: req.body.ano });
    if (existingUser) {
      throw new Error("Aadhar card number already exists! Please use a unique number.");
    }

    req.body.image = req.file.filename;

    const datas = await VOTERUSER.create(req.body);
    await datas.save();

    res.status(201).json({
      status: "Data Successfully Added!",
      message: "Success",
      data: datas,
    });
  } catch (error) {
    res.status(400).json({
      status: "Error",
      message: error.message,
    });
  }
});

router.get("/votes", async (req, res) => {
  try {
    const candidateName = req.query.candidate;
    if (!candidateName) {
      return res.status(400).json({ message: "Candidate name is required" });
    }

    const voters = await VOTERUSER.find({ cname: candidateName });
    res.json({ data: voters });
  } catch (error) {
    console.error("Error fetching votes:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

//view
router.get("/view", async function (req, res, next) {
  const datas = await VOTERUSER.find();

  try {
    res.status(200).json({
      status: "Data Successfully View",
      message: "Success",
      data: datas,
    });
  } catch (error) {
    res.status(404).json({
      status: "No Data Found",
      message: error.message,
    });
  }
});

// View category
router.get("/viewcategory", async (req, res, next) => {
  try {
    const categoryview = await VOTERADMIN.find().select("name category");
    res.status(200).json({
      status: "Data Successfully Viewed",
      message: "Success",
      data: categoryview,
    });
  } catch (error) {
    res.status(404).json({
      status: "No Data Found",
      message: error.message,
    });
  }
});

module.exports = router;
