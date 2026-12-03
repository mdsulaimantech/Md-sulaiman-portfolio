const Experience = require("../model/Experience");
const { ApiError } = require("../utils/ApiError");
const { apiResponse } = require("../utils/apiResponse");
const {
  experienceSchema,
  idSchema,
  toDbFields,
  toDto,
} = require("../validators/experience.validator");

// নতুন শুরুর তারিখ আগে, সমান হলে displayOrder অনুযায়ী
const LIST_SORT = { startDate: -1, displayOrder: 1, createdAt: -1 };

const parseId = (value) => {
  const parsed = idSchema.safeParse(value);

  if (!parsed.success) {
    throw new ApiError(400, "Invalid experience id.");
  }

  return parsed.data;
};

const parseBody = (body) => {
  const parsed = experienceSchema.safeParse(body);

  if (!parsed.success) {
    throw new ApiError(400, parsed.error.issues[0]?.message || "Invalid experience.");
  }

  return parsed.data;
};

// Public: শুধু Published
exports.getPublicExperiences = async (req, res, next) => {
  try {
    const docs = await Experience.find({ status: "Published" })
      .sort(LIST_SORT)
      .lean();

    return apiResponse(res, 200, "Experiences.", {
      experiences: docs.map(toDto),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: সব, Draft সহ
exports.getAllExperiences = async (req, res, next) => {
  try {
    const docs = await Experience.find().sort(LIST_SORT).lean();

    return apiResponse(res, 200, "Experiences.", {
      experiences: docs.map(toDto),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: নতুন যোগ
exports.createExperience = async (req, res, next) => {
  try {
    const data = parseBody(req.body);
    const created = await Experience.create(toDbFields(data));

    return apiResponse(res, 201, "Experience added.", {
      experience: toDto(created.toObject()),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: পুরো তথ্য বদল (frontend সবসময় পুরো form পাঠায়)
exports.updateExperience = async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const data = parseBody(req.body);

    const updated = await Experience.findByIdAndUpdate(id, toDbFields(data), {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    if (!updated) {
      throw new ApiError(404, "Experience not found.");
    }

    return apiResponse(res, 200, "Experience updated.", {
      experience: toDto(updated),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: মোছা
exports.deleteExperience = async (req, res, next) => {
  try {
    const deleted = await Experience.findByIdAndDelete(parseId(req.params.id));

    if (!deleted) {
      throw new ApiError(404, "Experience not found.");
    }

    return apiResponse(res, 200, "Experience deleted.");
  } catch (error) {
    next(error);
  }
};