const { validationResult } = require('express-validator');

exports.validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // return first error(s)
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};
