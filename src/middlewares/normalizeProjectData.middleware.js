const normalizeProjectData = (req, res, next) => {
  if (req.body.technologies !== undefined) {
    req.body.technologies = Array.isArray(req.body.technologies)
      ? req.body.technologies
      : [req.body.technologies];
  }

  next();
};

export default normalizeProjectData;
