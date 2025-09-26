import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { body } from 'express-validator';

const router = Router();
const userController = new UserController();

// Validation middleware
const createUserValidation = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('birthdate')
    .isISO8601()
    .withMessage('Please provide a valid birthdate in ISO format')
    .custom((value) => {
      const date = new Date(value);
      const now = new Date();
      if (date >= now) {
        throw new Error('Birthdate must be in the past');
      }
      return true;
    })
];

// Routes
router.post('/', createUserValidation, userController.createUser);
router.get('/:id', userController.getUserById);
router.get('/', userController.getUsers);

export default router;
