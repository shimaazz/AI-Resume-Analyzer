import Resume from "../models/Resume.js";
import Job from "../models/Job.js";
import Analysis from "../models/Analysis.js";
import { analyzeMatch } from "../utils/gemini.js";

export const createAnalysis = async (req, res) => {
  try {
    const { resumeId, jobId } = req.body;
    if (!resumeId || !jobId) {
      return res.status(400).json({ message: "Resume and job are required" });
    }

    const resume = await Resume.findOne({ _id: resumeId, user: req.user._id });
    const job = await Job.findOne({ _id: jobId, user: req.user._id });

    if (!resume) return res.status(404).json({ message: "Resume not found" });
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (!resume.text || resume.text.trim().length === 0) {
      return res
        .status(400)
        .json({
          message:
            "Resume has no extractable text. Please upload a proper PDF.",
        });
    }

    const result = await analyzeMatch(resume.text, job.description);

    const analysis = await Analysis.create({
      user: req.user._id,
      resume: resume._id,
      job: job._id,
      score: result.score,
      matchedSkills: result.matchedSkills,
      missingSkills: result.missingSkills,
      suggestions: result.suggestions,
      summary: result.summary,
    });

    res.status(201).json({ ...result, _id: analysis._id });
  } catch (error) {
    console.error("createAnalysis error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const getAnalyses = async (req, res) => {
  try {
    const analyses = await Analysis.find({ user: req.user._id })
      .populate("resume", "filename")
      .populate("job", "title company")
      .sort({ createdAt: -1 });
    res.json(analyses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      user: req.user._id,
    })
      .populate("resume", "filename text skills")
      .populate("job", "title company description");
    if (!analysis)
      return res.status(404).json({ message: "Analysis not found" });
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

