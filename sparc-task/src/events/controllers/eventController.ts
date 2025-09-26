import { Request, Response } from 'express';
import { EventService, CreateEventData } from '../services/eventService';
import { validationResult } from 'express-validator';

export class EventController {
  private eventService: EventService;

  constructor() {
    this.eventService = new EventService();
  }

  createEvent = async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      // if there are errors from routes, return 400 status and the errors
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
        return;
      }
      
      const eventData: CreateEventData = {
        title: req.body.title,
        description: req.body.description,
        date: new Date(req.body.date),
        location: req.body.location
      };

      const event = await this.eventService.createEvent(eventData);

      res.status(201).json({
        success: true,
        message: 'Event created successfully',
        data: event
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to create event',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  getAllEvents = async (req: Request, res: Response): Promise<void> => {
    try {
      const events = await this.eventService.getAllEvents();

      res.status(200).json({
        success: true,
        message: 'Events retrieved successfully',
        data: events,
        count: events.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to get events',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  deleteEvent = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Event ID is required'
        });
        return;
      }

      const deleted = await this.eventService.deleteEvent(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Event not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Event deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete event',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };
}
