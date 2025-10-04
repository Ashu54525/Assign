const express = require('express');
const { body } = require('express-validator');
const { validateRequest } = require('../../utils/validator');
const AuthController = require('../../controllers/auth.controller'); // uses services internally

const router = express.Router();

/**
 * POST /api/v1/auth/register
 */
router.post(
  '/register',
  [
    body('name').optional().isString().isLength({ min: 2 }),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('role').optional().isIn(['user', 'admin'])
  ],
  validateRequest,
  AuthController.register
);

/**
 * POST /api/v1/auth/login
 */
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  validateRequest,
  AuthController.login
);

module.exports = router;
