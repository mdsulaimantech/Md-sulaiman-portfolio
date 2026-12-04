const Project = require("../model/Project");
const { ApiError } = require("../utils/ApiError");
const { apiResponse } = require("../utils/apiResponse");
const { projectSchema, idSchema } = require("../validators/project.validator");

// কম displayOrder আগে, সমান হলে নতুন আগে
const LIST_SORT = { displayOrder: 1, createdAt: -1 };

// Frontend-এর জন্য সহজ আকার: _id-এর বদলে id
const toDto = (doc) => ({
  id: String(doc._id),
  title: doc.title,
  category: doc.category,
  description: doc.description,
  technologies: doc.technologies || [],
  features: doc.features || [],
  github: doc.github || "",
  live: doc.live || "",
  image: doc.image || "",
  status: doc.status,
  displayOrder: doc.displayOrder ?? 0,
});

const parseId = (value) => {
  const parsed = idSchema.safeParse(value);

  if (!parsed.success) {
    throw new ApiError(400, "Invalid project id.");
  }

  return parsed.data;
};

const parseBody = (body) => {
  const parsed = projectSchema.safeParse(body);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues[0]?.message || "Invalid project.",
    );
  }

  return parsed.data;
};

// Public: শুধু Published
exports.getPublicProjects = async (req, res, next) => {
  try {
    const docs = await Project.find({ status: "Published" })
      .sort(LIST_SORT)
      .lean();

    return apiResponse(res, 200, "Projects.", {
      projects: docs.map(toDto),
    });
  } catch (error) {
    next(error);
  }
};

// Public: একটা Published project। Draft হলে 404
exports.getPublicProject = async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const doc = await Project.findOne({ _id: id, status: "Published" }).lean();

    if (!doc) {
      throw new ApiError(404, "Project not found.");
    }

    return apiResponse(res, 200, "Project details.", {
      project: toDto(doc),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: সব, Draft সহ
exports.getAllProjects = async (req, res, next) => {
  try {
    const docs = await Project.find().sort(LIST_SORT).lean();

    return apiResponse(res, 200, "Projects.", {
      projects: docs.map(toDto),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: নতুন যোগ
exports.createProject = async (req, res, next) => {
  try {
    const data = parseBody(req.body);
    const created = await Project.create(data);

    return apiResponse(res, 201, "Project added.", {
      project: toDto(created.toObject()),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: পুরো তথ্য বদল
exports.updateProject = async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const data = parseBody(req.body);

    const updated = await Project.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    if (!updated) {
      throw new ApiError(404, "Project not found.");
    }

    return apiResponse(res, 200, "Project updated.", {
      project: toDto(updated),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: মোছা
exports.deleteProject = async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(parseId(req.params.id));

    if (!deleted) {
      throw new ApiError(404, "Project not found.");
    }

    return apiResponse(res, 200, "Project deleted.");
  } catch (error) {
    next(error);
  }
};
