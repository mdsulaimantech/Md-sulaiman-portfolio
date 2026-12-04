const Skill = require("../model/Skill");
const { ApiError } = require("../utils/ApiError");
const { apiResponse } = require("../utils/apiResponse");
const { skillSchema, idSchema } = require("../validators/skill.validator");

const LIST_SORT = { category: 1, displayOrder: 1, name: 1 };

const toDto = (doc) => ({
  id: String(doc._id),
  name: doc.name,
  category: doc.category,
  iconUrl: doc.iconUrl || "",
  status: doc.status,
  displayOrder: doc.displayOrder ?? 0,
});

const parseId = (value) => {
  const parsed = idSchema.safeParse(value);

  if (!parsed.success) {
    throw new ApiError(400, "Invalid skill id.");
  }

  return parsed.data;
};

const parseBody = (body) => {
  const parsed = skillSchema.safeParse(body);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues[0]?.message || "Invalid skill.",
    );
  }

  return parsed.data;
};

// একই নাম দুবার হলে MongoDB error code 11000 আসে, সেটা বাংলা/ইংরেজি বার্তায় বদলাই
const handleDuplicate = (error) => {
  if (error.code === 11000) {
    throw new ApiError(409, "A skill with this name already exists.");
  }

  throw error;
};

// Public: শুধু Published
exports.getPublicSkills = async (req, res, next) => {
  try {
    const docs = await Skill.find({ status: "Published" })
      .sort(LIST_SORT)
      .lean();

    return apiResponse(res, 200, "Skills.", {
      skills: docs.map(toDto),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: সব, Draft সহ
exports.getAllSkills = async (req, res, next) => {
  try {
    const docs = await Skill.find().sort(LIST_SORT).lean();

    return apiResponse(res, 200, "Skills.", {
      skills: docs.map(toDto),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: নতুন যোগ
exports.createSkill = async (req, res, next) => {
  try {
    const data = parseBody(req.body);
    const created = await Skill.create(data).catch(handleDuplicate);

    return apiResponse(res, 201, "Skill added.", {
      skill: toDto(created.toObject()),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: পুরো তথ্য বদল
exports.updateSkill = async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const data = parseBody(req.body);

    const updated = await Skill.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    })
      .lean()
      .catch(handleDuplicate);

    if (!updated) {
      throw new ApiError(404, "Skill not found.");
    }

    return apiResponse(res, 200, "Skill updated.", {
      skill: toDto(updated),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: মোছা
exports.deleteSkill = async (req, res, next) => {
  try {
    const deleted = await Skill.findByIdAndDelete(parseId(req.params.id));

    if (!deleted) {
      throw new ApiError(404, "Skill not found.");
    }

    return apiResponse(res, 200, "Skill deleted.");
  } catch (error) {
    next(error);
  }
};
