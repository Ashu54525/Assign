const express = require('express');
const { body, param } = require('express-validator');
const auth = require('../../middlewares/auth.middleware');
const role = require('../../middlewares/role.middleware');
const { validateRequest } = require('../../utils/validator');
const TasksController = require('../../controllers/tasks.controller');

const router = express.Router();

// All task routes protected
router.use(auth);

/**
 * GET /api/v1/tasks/      - list tasks (for user: their tasks; admin: all)
 */
router.get('/', TasksController.list);

/**
 * POST /api/v1/tasks
 */
router.post(
  '/',
  [
    body('title').isString().notEmpty(),
    body('description').optional().isString()
  ],
  validateRequest,
  TasksController.create
);

/**
 * GET /api/v1/tasks/:id
 */
router.get(
  '/:id',
  [param('id').isString().notEmpty()],
  validateRequest,
  TasksController.get
);

/**
 * PUT /api/v1/tasks/:id
 */
router.put(
  '/:id',
  [
    param('id').isString().notEmpty(),
    body('title').optional().isString(),
    body('description').optional().isString(),
    body('status').optional().isIn(['todo', 'in-progress', 'done'])
  ],
  validateRequest,
  TasksController.update
);

/**
 * DELETE /api/v1/tasks/:id
 * Only admins or owners can delete; the controller will enforce owner/admin policy.
 */
router.delete(
  '/:id',
  [param('id').isString().notEmpty()],
  validateRequest,
  TasksController.remove
);

module.exports = router;
