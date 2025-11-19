import fs from "node:fs/promises";
import path from "node:path";
import { getProjectsData,getCodeLabData } from "./utils/getData.js";
import { sendError } from "./utils/sendError.js";
import { v4 as uuidv4 } from "uuid";

const pathToRoot = process.cwd();
const pathToResource = path.join(pathToRoot, "data", "projects.json");

export const addPost = async (req, res) => {
  try {
    const {
      category,
      featured,
      title,
      shortDescription,
      description,
      fullDescription,
      technologies,
      image,
      github,
      live,
      duration,
      team,
      status,
      features,
      challenges,
      learnings,
    } = req.body;
    if (
      !category ||
      !title ||
      !shortDescription ||
      !description ||
      !fullDescription ||
      !technologies ||
      !image ||
      !github ||
      !live ||
      !duration ||
      !team ||
      !status ||
      !features ||
      !challenges ||
      !learnings
    ) {
      return sendError(res, 400, { error: "All fields are required" });
    }
    const newProject = {
      id: uuidv4(),
      title,
      category,
      featured,
      shortDescription,
      description,
      fullDescription,
      technologies,
      image,
      github,
      live,
      features,
      duration,
      team,
      status,
      challenges,
      learnings,
    };
    const projects = await getProjectsData();
    projects.projects.push(newProject);
    await fs.writeFile(
      pathToResource,
      JSON.stringify(projects, null, 2),
      "utf8"
    );
    res
      .status(201)
      .json({
        message: "Project created successfully",
        newProject: newProject,
      });
  } catch (error) {
    sendError(res, 400, { error: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const id = req.params.id;

    const data = await getProjectsData();
    const projects = data.projects;
    const foundProject = projects.find((p) => p.id === id);
    if (!foundProject)
      return sendError(res, 404, { error: `Project with id ${id} not found!` });
    const updatedProjects = projects.filter((p) => p.id !== id);
    await fs.writeFile(
      pathToResource,
      JSON.stringify({ projects: updatedProjects }, null, 2),
      "utf8"
    );
    res
      .status(200)
      .json({ message: "Project deleted successfully!", updatedProjects });
  } catch (error) {
    sendError(res, 400, { error: error.message });
    console.log(error.message);
  }
};

 const validateRequiredFields = (body, requiredFields) => {
  for (const field of requiredFields) {
    if (body[field] === undefined) {
      return `${field} is required`;
    }
  }
  return null;
};


export const updateProject = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return sendError(res, 404, { error: "Route not found!" });
    const data = await getProjectsData();
    const projects = data.projects;
    const foundProject = projects.find((p) => p.id === id);
    if (!foundProject)
      return sendError(res, 404, { error: "Project not found!" });
    const {
      category,
      featured,
      title,
      shortDescription,
      description,
      fullDescription,
      technologies,
      image,
      github,
      live,
      duration,
      team,
      status,
      features,
      challenges,
      learnings,
    } = req.body;
    const requiredFields = [
  "category",
  "featured",
  "title",
  "shortDescription",
  "description",
  "fullDescription",
  "technologies",
  "image",
  "github",
  "live",
  "duration",
  "team",
  "status",
  "features",
  "challenges",
  "learnings",
];

const errorMessage = validateRequiredFields(req.body, requiredFields);
if (errorMessage) {
  return sendError(res, 400, { error: errorMessage });
}

    const updatedProject = {
      id: foundProject.id,
      category,
      featured,
      title,
      shortDescription,
      description,
      fullDescription,
      technologies,
      image,
      github,
      live,
      duration,
      team,
      status,
      features,
      challenges,
      learnings,
    }
    const foundIndex = projects.findIndex((p) => p.id === id)
    projects[foundIndex] = updatedProject
    await fs.writeFile(pathToResource, JSON.stringify({projects: projects}, null, 2), 'utf8')
    res.status(200).json({success: true, message: "Project Updated successfully", updatedProject})
  } catch (error) {
    sendError(res, 500, { error: error.message });
  }
};

export const addCodLab = async (req, res) => {
  try {
    const { title, description, tech, color, github, live, difficulty, icon } = req.body
  if (title === '' || description === '' || tech === undefined || color === '' || github === '' || live === '' || difficulty === '' || icon === '') {
    return sendError(res, 400, {error: 'All fields are required'})
  }
  const data = await getCodeLabData()
  const codeLabs = data.codeLabs
  const newCodLab = {
    id: uuidv4(),
    title,
    description,
    tech,
    color,
    github,
    live,
    difficulty,
    icon
  }
  codeLabs.push(newCodLab)
  const pathToRoot = process.cwd()
  const pathToResource = path.join(pathToRoot, 'data', 'codelab.json')
    await fs.writeFile(pathToResource, JSON.stringify({ codeLabs: codeLabs }, null, 2), 'utf8')
    res.status(201).json({success: true, message: 'codLab successfully created!', data: codeLabs})
  } catch (error) {
    sendError(res, 500, {error: error.message})
  }
  
}

export const deleteCodeLab = async (req, res) => {
  try {
    const id = req.params.id;

    const data = await getCodeLabData();
    const codeLabs = data.codeLabs;
    const foundCodeLab = codeLabs.find((c) => c.id === id);
    if (!foundCodeLab)
      return sendError(res, 404, { error: `CodeLab with id ${id} not found!` });
    const updatedCodeLabs = codeLabs.filter((p) => p.id !== id);
    const pathToRoot = process.cwd()
  const pathToResource = path.join(pathToRoot, 'data', 'codelab.json')
    await fs.writeFile(
      pathToResource,
      JSON.stringify({ codeLabs: updatedCodeLabs }, null, 2),
      "utf8"
    );
    res
      .status(200)
      .json({ message: "CodeLab deleted successfully!", updatedCodeLabs });
  } catch (error) {
    sendError(res, 400, { error: error.message });
    console.log(error.message);
  }
};

export const updateCodeLab = async (req, res) => {
  try {
    const id = Number(req.url.split('/')[2]);

    const { title, description, tech, color, live, difficulty, github, icon } = req.body;

    if (!title || !description || !tech || !color || !live || !difficulty || !github || !icon) {
      sendError(res, 400, { error: 'All fields are required' });
      return;
    }

    const updatedFields = {
      title,
      description,
      tech,
      color,
      live,
      difficulty,
      github,
      icon,
    };

    const data = await getCodeLabData();
    const codeLabs = data.codeLabs;

    const foundIndex = codeLabs.findIndex(c => c.id === id);

    if (foundIndex === -1) {
      return sendError(res, 404, { error: `No codeLab with the id of ${id} found.` });
    }

    // Merge to keep original id + other fields
    codeLabs[foundIndex] = {
      ...codeLabs[foundIndex],
      ...updatedFields,
    };

    const pathToResource = path.join(process.cwd(), 'data', 'codelab.json');

    await fs.writeFile(
      pathToResource,
      JSON.stringify({ codeLabs: codeLabs }, null, 2)
    );

    res.status(200).json({
      success: true,
      message: 'CodeLab updated successfully',
      codeLabs
    });
  } catch (error) {
    sendError(res, 500, { error: error.message });
  }
};
