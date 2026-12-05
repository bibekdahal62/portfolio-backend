const normalizeProfileData = (req, res, next) => {
  const jsonFields = [
    "address",
    "socialLinks",
    "skills",
    "seo",
    "resume",
  ];

  for (const field of jsonFields) {
    if (req.body[field] !== undefined && typeof req.body[field] === "string") {
      try {
        req.body[field] = JSON.parse(req.body[field]);
      } catch (error) {
        // leave as-is if not valid JSON; Zod will report a validation error
      }
    }
  }

  next();
};

export default normalizeProfileData;
