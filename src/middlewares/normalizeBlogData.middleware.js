const normalizeBlogData = (req, res, next) => {
  if (req.body.tags !== undefined) {
    req.body.tags = Array.isArray(req.body.tags)
      ? req.body.tags
      : [req.body.tags];
  }

  next();
};

export default normalizeBlogData;
