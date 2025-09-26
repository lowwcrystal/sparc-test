import { Router } from 'express';
import { EventController } from '../controllers/eventController';
import { body } from 'express-validator';

const router = Router();
const eventController = new EventController();

// Validation 
const createEventValidation = [
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 2, max: 200 })
    .withMessage('Title must be between 2 and 200 characters'),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('date')
    .notEmpty()
    .withMessage('Please provide a valid date')
    .custom((value) => {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date format');
      }
      return true;
    }),
  body('location')
    .notEmpty()
    .withMessage('Location is required')
    .isLength({ min: 3, max: 200 })
    .withMessage('Location must be between 3 and 200 characters')
];

// Routes
router.post('/', createEventValidation, eventController.createEvent);
router.get('/', eventController.getAllEvents);
router.delete('/:id', eventController.deleteEvent);

export default router;
