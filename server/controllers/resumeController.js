import Resume from "../models/Resume.js";
import parsePDF from "../utils/pdfParser.js";
import { extractSkills } from "../utils/gemini.js";
import cloudinary from "../config/cloudinary.js";
import axios from "axios";
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No PDF file uploaded' })
    }
    const { path, originalname, filename } = req.file


    let text = ''
    let skills = []
    try {
      text = await parsePDF(path)
      if (text && text.trim().length > 0) {
        skills = await extractSkills(text)
      }
    } catch (err) {
      console.error('PDF/AI parse error:', err)
    }

    const resume = await Resume.create({
      user: req.user._id,
      filename: originalname,
      url: path,
      publicId: filename || req.file.public_id,
      text,
      skills,
    })

    res.status(201).json(resume)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select("-text");
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    try {
      if (resume.publicId) {
        await cloudinary.uploader.destroy(resume.publicId, {
          resource_type: "raw",
        });
      }
    } catch (err) {
      console.error("Cloudinary delete error:", err);
    }
    await resume.deleteOne();
    res.json({ message: "Resume deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
