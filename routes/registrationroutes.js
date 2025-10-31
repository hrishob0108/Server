const express = require("express");
const router = express.Router();
const Registration = require("../model/registration");

// POST → Register a team
router.post("/register", async (req, res) => {
  try {
    const { teamName, leadName, leadEmail, accomdation, hostelName, roomNumber, members } = req.body;

    // Basic validation
    if (!teamName || !leadName || !leadEmail || !accomdation) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Validate lead email
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(leadEmail)) {
      return res.status(400).json({ message: "Invalid lead email" });
    }

    // Optional: validate member emails
    if (Array.isArray(members)) {
      for (let i = 0; i < members.length; i++) {
        const m = members[i];
        if (m.email && !emailRegex.test(m.email)) {
          return res.status(400).json({ message: `Invalid email for member ${i + 1}` });
        }
      }
    }

    // Check if lead email is already registered
    const existing = await Registration.findOne({ leadEmail });
    if (existing) {
      return res.status(400).json({ message: "Lead email already registered" });
    }

    const newRegistration = new Registration({
      teamName,
      leadName,
      leadEmail,
      accomdation,
      hostelName,
      roomNumber,
      members, // note: matches frontend field
    });

    await newRegistration.save();

    res.status(201).json({ message: "Team registered successfully", id: newRegistration._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET → Get all registered teams
router.get("/all", async (req, res) => {
  try {
    const teams = await Registration.find().sort({ createdAt: -1 });
    res.json(teams);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
